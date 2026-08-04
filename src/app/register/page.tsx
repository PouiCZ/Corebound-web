import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { RegisterForm } from "@/components/register-form";
import { Icon } from "@/components/ornaments";
import { Panel } from "@/components/ui";
import { getCurrentUser } from "@/lib/session";
import { registerPage, site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Registrace",
  description: `Založ si účet na serveru ${site.name} a vstup do světa ${site.world} během minuty.`,
};

export default async function RegisterPage() {
  if (await getCurrentUser()) {
    redirect("/account");
  }

  return (
    <AuthShell
      eyebrow={registerPage.eyebrow}
      title={registerPage.title}
      subtitle={registerPage.subtitle}
      footer={
        <>
          Už tu účet máš?{" "}
          <Link href="/login" className="text-gold-300 hover:text-gold-200">
            Přihlas se
          </Link>
        </>
      }
      aside={
        <Panel className="cb-clip h-full p-8 sm:p-10">
          <p className="cb-eyebrow">{registerPage.asideEyebrow}</p>
          <h2 className="cb-display mt-4 text-2xl font-bold text-gold-200">
            {registerPage.asideTitle}
          </h2>

          <ol className="mt-9 space-y-7">
            {registerPage.steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center border border-gold-500/40 text-gold-400">
                  <Icon name={step.icon} className="h-5 w-5" />
                  <span className="cb-display absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center bg-gold-400 text-[0.6rem] font-bold text-ink-950">
                    {index + 1}
                  </span>
                </span>
                <span>
                  <span className="cb-display block text-base font-bold text-gold-200">
                    {step.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-mist">
                    {step.body}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 border-t border-gold-500/15 pt-6">
            <p className="text-xs leading-relaxed text-mist/80">
              {registerPage.asideNote}
            </p>
          </div>
        </Panel>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
