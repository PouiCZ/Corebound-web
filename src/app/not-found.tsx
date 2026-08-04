import Link from "next/link";
import { CoreboundSigil, Divider, RuneCircle } from "@/components/ornaments";
import { notFoundPage } from "@/lib/site-config";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-24">
      <RuneCircle className="cb-anim-rotate-slow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 opacity-25" />

      <div className="text-center">
        <CoreboundSigil className="mx-auto h-14 w-14 opacity-70" />
        <p className="cb-display cb-gold-text mt-8 text-7xl font-black tracking-[0.14em] sm:text-8xl">
          404
        </p>
        <Divider className="mx-auto mt-6 max-w-xs" />
        <h1 className="cb-display mt-6 text-2xl font-bold text-gold-200">
          {notFoundPage.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-mist">
          {notFoundPage.body}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="cb-btn cb-btn-primary cb-clip">
            {notFoundPage.primary}
          </Link>
          <Link href="/news" className="cb-btn cb-btn-ghost cb-clip">
            {notFoundPage.secondary}
          </Link>
        </div>
      </div>
    </div>
  );
}
