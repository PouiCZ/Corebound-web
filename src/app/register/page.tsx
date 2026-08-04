import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { RegisterForm } from "@/components/register-form";
import { Icon } from "@/components/ornaments";
import { Panel } from "@/components/ui";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Registrace",
  description:
    "Založ si účet na serveru Corebound a vstup do světa Interlude během minuty.",
};

const steps = [
  {
    icon: "users",
    title: "Založ účet",
    body: "Jméno účtu, e-mail a heslo. Stejné údaje použiješ i v herním klientovi.",
  },
  {
    icon: "download",
    title: "Stáhni klienta",
    body: "Plný Interlude klient s patchem, nebo jen patch, pokud už hru máš.",
  },
  {
    icon: "sword",
    title: "Vytvoř postavu",
    body: "Pět ras, 31 povolání. Do 40. levelu je změna cesty zdarma.",
  },
];

export default async function RegisterPage() {
  if (await getCurrentUser()) {
    redirect("/account");
  }

  return (
    <AuthShell
      eyebrow="Nový hráč"
      title="Založit účet"
      subtitle="Jeden účet pro web i pro hru. Žádné poplatky, žádné čekání na schválení."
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
          <p className="cb-eyebrow">Tři kroky do hry</p>
          <h2 className="cb-display mt-4 text-2xl font-bold text-gold-200">
            Než se rozezní gongy Gludia
          </h2>

          <ol className="mt-9 space-y-7">
            {steps.map((step, index) => (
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
              Heslo ukládáme výhradně jako bcrypt hash a relace držíme v
              databázi – kdykoli se dají odhlásit na všech zařízeních.
            </p>
          </div>
        </Panel>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
