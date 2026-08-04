import Link from "next/link";
import { navigation, site } from "@/lib/site-config";
import { CoreboundSigil, Icon } from "@/components/ornaments";

const legalLinks = [
  { href: "/server#pravidla", label: "Pravidla serveru" },
  { href: "/server#rates", label: "Rates & nastavení" },
  { href: "/download", label: "Instalace klienta" },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-gold-500/20 bg-ink-950/80">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <CoreboundSigil className="h-9 w-9" />
            <span className="cb-display cb-gold-text text-lg font-bold tracking-[0.28em]">
              {site.name}
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
            {site.description}
          </p>
          <a
            href={site.discordUrl}
            className="cb-btn cb-btn-ghost cb-clip mt-7 px-5 py-2.5"
            target="_blank"
            rel="noreferrer noopener"
          >
            <Icon name="discord" filled className="h-4 w-4" />
            Discord
          </a>
        </div>

        <div>
          <h3 className="cb-eyebrow">Navigace</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-mist transition-colors hover:text-gold-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="cb-eyebrow">Hráčům</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {legalLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-mist transition-colors hover:text-gold-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/register"
                className="text-mist transition-colors hover:text-gold-200"
              >
                Založit účet
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold-500/12">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-mist/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. Fanouškovský projekt bez
            vazby na NCSOFT.
          </p>
          <p>
            Lineage II a všechny související ochranné známky jsou majetkem
            NCSOFT Corporation.
          </p>
        </div>
      </div>
    </footer>
  );
}
