import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "@/components/login-form";
import { getCurrentUser } from "@/lib/session";
import { loginPage, site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Přihlášení",
  description: `Přihlas se ke svému účtu na serveru ${site.name}.`,
};

export default async function LoginPage() {
  if (await getCurrentUser()) {
    redirect("/account");
  }

  return (
    <AuthShell
      eyebrow={loginPage.eyebrow}
      title={loginPage.title}
      subtitle={loginPage.subtitle}
      footer={
        <>
          Ještě nemáš účet?{" "}
          <Link href="/register" className="text-gold-300 hover:text-gold-200">
            Založ si ho zdarma
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
