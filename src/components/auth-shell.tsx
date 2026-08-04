import Link from "next/link";
import type { ReactNode } from "react";
import { CoreboundSigil, Divider, RuneCircle } from "@/components/ornaments";

/** Společný rám pro přihlášení i registraci. */
export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
  aside,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <RuneCircle className="cb-anim-rotate-slow absolute left-1/2 top-[-30%] h-[760px] w-[760px] -translate-x-1/2 opacity-25" />
        <div className="absolute left-1/2 top-1/4 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-arcane-500/10 blur-[120px]" />
      </div>

      <div
        className={`mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 ${
          aside ? "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]" : "max-w-xl"
        }`}
      >
        <div className="cb-panel cb-corners cb-clip cb-anim-rise p-8 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <Link href="/" aria-label="Zpět na úvod">
              <CoreboundSigil className="h-12 w-12" />
            </Link>
            <p className="cb-eyebrow mt-6">{eyebrow}</p>
            <h1 className="cb-display cb-gold-text mt-3 text-3xl font-bold">
              {title}
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
              {subtitle}
            </p>
            <Divider className="mt-7 w-full" />
          </div>

          <div className="mt-8">{children}</div>

          <div className="mt-8 border-t border-gold-500/15 pt-6 text-center text-sm text-mist">
            {footer}
          </div>
        </div>

        {aside && (
          <div className="cb-anim-rise [animation-delay:120ms]">{aside}</div>
        )}
      </div>
    </div>
  );
}
