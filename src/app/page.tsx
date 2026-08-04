import Link from "next/link";
import { Hero } from "@/components/hero";
import { Icon } from "@/components/ornaments";
import {
  CategoryBadge,
  Panel,
  Section,
  SectionHeading,
  StatTile,
} from "@/components/ui";
import { prisma } from "@/lib/prisma";
import { getServerStatus } from "@/lib/server-status";
import { getCurrentUser } from "@/lib/session";
import { classes, features, rates, roadmap, site } from "@/lib/site-config";

// Stav serveru i novinky se čtou z DB při každém požadavku.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [status, user, news] = await Promise.all([
    getServerStatus(),
    getCurrentUser(),
    prisma.newsPost.findMany({ orderBy: { publishedAt: "desc" }, take: 3 }),
  ]);

  return (
    <>
      <Hero status={status} isLoggedIn={Boolean(user)} />

      {/* --- Přednosti serveru --- */}
      <Section id="features">
        <SectionHeading
          eyebrow="Proč Corebound"
          title="Interlude, jak má být"
          description="Server stavíme pro lidi, kteří si pamatují, jak chutnal první Baium. Žádné zkratky, ale ani zbytečná frustrace."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Panel
              key={feature.title}
              className="cb-clip group p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center border border-gold-500/35 text-gold-400 transition-colors duration-300 group-hover:border-gold-400/70 group-hover:text-gold-200">
                <Icon name={feature.icon} className="h-6 w-6" />
              </span>
              <h3 className="cb-display mt-6 text-lg font-bold text-gold-200">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {feature.body}
              </p>
            </Panel>
          ))}
        </div>
      </Section>

      {/* --- Rates --- */}
      <Section id="rates" className="border-y border-gold-500/12 bg-ink-900/40">
        <SectionHeading
          eyebrow="Nastavení světa"
          title="Rates a pravidla"
          description="Vyvážené tak, aby cesta na 80. level trvala měsíce, ne roky – a aby si jí hráč vážil."
        />

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rates.map((rate) => (
            <StatTile
              key={rate.label}
              label={rate.label}
              value={rate.value}
              note={rate.note}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/server" className="cb-btn cb-btn-ghost cb-clip">
            Kompletní nastavení serveru
          </Link>
        </div>
      </Section>

      {/* --- Rasy --- */}
      <Section id="races">
        <SectionHeading
          eyebrow="Volba cesty"
          title="Pět ras, jedna kronika"
          description="Každá rasa má v Corebound své nezastupitelné místo – od dwarfské ekonomiky po dark elfí nájezdy."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {classes.map((race) => (
            <Panel
              key={race.name}
              className="cb-clip group relative overflow-hidden p-7"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${race.accent} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div className="relative">
                <p className="text-[0.6rem] uppercase tracking-[0.3em] text-gold-500">
                  {race.role}
                </p>
                <h3 className="cb-display mt-3 text-2xl font-bold text-gold-200">
                  {race.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  {race.body}
                </p>
              </div>
            </Panel>
          ))}

          <Panel className="cb-clip flex flex-col justify-center p-7 text-center">
            <p className="cb-display text-lg font-bold text-gold-200">
              Ještě váháš?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              Do 40. levelu je změna povolání zdarma. Vyzkoušej si víc cest.
            </p>
            <Link
              href="/register"
              className="cb-btn cb-btn-primary cb-clip mt-6 self-center"
            >
              Vstoupit do světa
            </Link>
          </Panel>
        </div>
      </Section>

      {/* --- Novinky --- */}
      {news.length > 0 && (
        <Section id="news" className="border-y border-gold-500/12 bg-ink-900/40">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Z kroniky"
              title="Poslední zprávy"
            />
            <Link href="/news" className="cb-btn cb-btn-ghost cb-clip shrink-0">
              Všechny novinky
            </Link>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {news.map((post) => (
              <Link key={post.id} href={`/news/${post.slug}`} className="group">
                <Panel className="cb-clip flex h-full flex-col p-7 transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center gap-3">
                    <CategoryBadge category={post.category} />
                    <time
                      dateTime={post.publishedAt.toISOString()}
                      className="text-xs text-mist/70"
                    >
                      {post.publishedAt.toLocaleDateString("cs-CZ", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                  <h3 className="cb-display mt-5 text-lg font-bold text-gold-200 transition-colors group-hover:text-gold-300">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">
                    {post.excerpt}
                  </p>
                  <span className="cb-display mt-6 text-xs uppercase tracking-[0.22em] text-gold-400">
                    Číst dál →
                  </span>
                </Panel>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* --- Roadmapa --- */}
      <Section id="roadmap">
        <SectionHeading
          eyebrow="Plán vývoje"
          title="Cesta ke Frintezze"
          description="Obsah otevíráme postupně, aby měl každý kus světa svůj čas na scéně."
        />

        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((item, index) => (
            <li key={item.title}>
              <Panel className="cb-clip h-full p-7">
                <div className="flex items-center justify-between">
                  <span className="cb-display text-[0.62rem] uppercase tracking-[0.28em] text-gold-500">
                    {item.phase}
                  </span>
                  <span
                    className={`h-2 w-2 rotate-45 ${
                      index === 0 ? "bg-gold-300" : "bg-ink-600"
                    }`}
                  />
                </div>
                <h3 className="cb-display mt-5 text-lg font-bold text-gold-200">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-arcane-400/80">
                  {item.date}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-mist">
                  {item.body}
                </p>
              </Panel>
            </li>
          ))}
        </ol>
      </Section>

      {/* --- Závěrečná výzva --- */}
      <Section className="pb-28">
        <Panel className="cb-clip relative overflow-hidden px-6 py-16 text-center sm:px-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(208,167,92,0.14),transparent_70%)]" />
          <div className="relative">
            <p className="cb-eyebrow">Jádro čeká</p>
            <h2 className="cb-display cb-gold-text mt-5 text-3xl font-bold sm:text-5xl">
              Napiš svou kroniku
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[0.97rem] leading-relaxed text-mist">
              Registrace zabere minutu, klienta stáhneš za deset. Zbytek už je na
              tobě a tvém klanu.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={user ? "/account" : "/register"}
                className="cb-btn cb-btn-primary cb-clip w-full sm:w-auto"
              >
                {user ? "Můj účet" : "Vytvořit účet"}
              </Link>
              <a
                href={site.discordUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="cb-btn cb-btn-ghost cb-clip w-full sm:w-auto"
              >
                <Icon name="discord" filled className="h-4 w-4" />
                Přidat se na Discord
              </a>
            </div>
          </div>
        </Panel>
      </Section>
    </>
  );
}
