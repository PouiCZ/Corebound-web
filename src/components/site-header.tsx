"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, site } from "@/lib/site-config";
import { CoreboundSigil, Icon } from "@/components/ornaments";

type HeaderUser = { username: string; role: string } | null;

export function SiteHeader({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-gold-500/25 bg-ink-950/88 backdrop-blur-md shadow-[0_10px_40px_-20px_rgba(0,0,0,0.95)]"
          : "border-b border-transparent bg-gradient-to-b from-ink-950/85 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <CoreboundSigil className="h-10 w-10 transition-transform duration-500 group-hover:rotate-180" />
          <span className="flex flex-col leading-none">
            <span className="cb-display cb-gold-text text-xl font-bold tracking-[0.28em]">
              {site.name}
            </span>
            <span className="mt-1 text-[0.58rem] uppercase tracking-[0.34em] text-mist">
              {site.chronicle}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="cb-nav-link"
              data-active={isActive(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <Link href="/account" className="cb-btn cb-btn-ghost cb-clip px-5 py-2.5">
              <Icon name="users" className="h-4 w-4" />
              {user.username}
            </Link>
          ) : (
            <>
              <Link href="/login" className="cb-btn cb-btn-ghost cb-clip px-5 py-2.5">
                Přihlásit
              </Link>
              <Link
                href="/register"
                className="cb-btn cb-btn-primary cb-clip px-5 py-2.5"
              >
                Registrace
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Otevřít menu"
          className="flex h-11 w-11 items-center justify-center border border-gold-500/40 bg-ink-900/70 text-gold-200 lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        // Klik kamkoli v panelu (typicky na odkaz) menu zase zavře.
        <div
          onClick={() => setMenuOpen(false)}
          className="border-t border-gold-500/20 bg-ink-950/97 px-5 py-6 backdrop-blur-md lg:hidden"
        >
          <nav className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="cb-nav-link"
                data-active={isActive(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-7 flex flex-col gap-3">
            {user ? (
              <Link href="/account" className="cb-btn cb-btn-primary cb-clip">
                Můj účet
              </Link>
            ) : (
              <>
                <Link href="/login" className="cb-btn cb-btn-ghost cb-clip">
                  Přihlásit
                </Link>
                <Link href="/register" className="cb-btn cb-btn-primary cb-clip">
                  Založit účet
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
