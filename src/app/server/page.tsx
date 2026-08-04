import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ornaments";
import {
  PageHeader,
  Panel,
  Section,
  SectionHeading,
  StatTile,
} from "@/components/ui";
import { getServerStatus } from "@/lib/server-status";
import { enchantRates, rates, site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Server",
  description:
    "Rates, enchant, quality-of-life úpravy a pravidla serveru Corebound (Interlude C6).",
};

export const dynamic = "force-dynamic";

const worldSettings = [
  { label: "Chronicle", value: site.chronicle },
  { label: "Max. postav na účet", value: "7" },
  { label: "Buff sloty", value: "24 + 4 dances/songs" },
  { label: "Délka buffu", value: "2 hodiny" },
  { label: "Auto-loot", value: "Ano (mimo raid bossy)" },
  { label: "Offline shop", value: "Neomezeně, 24 h" },
  { label: "Subclass", value: "Bez questu, max 3" },
  { label: "Noblesse", value: "Klasický quest" },
  { label: "Geodata", value: "Plná, včetně pathfindingu" },
  { label: "Lokalita serverů", value: "Praha & Frankfurt" },
  { label: "Ochrana", value: "Vlastní anti-bot + Smartguard" },
  { label: "Restarty", value: "Denně 06:00 (5 min)" },
];

const qualityOfLife = [
  "Globální gatekeeper do všech měst za symbolickou adenu.",
  "Class manager pro první tři profese, čtvrtá jen questem.",
  "NPC buffer do 76. levelu, poté už jen skutečná party.",
  "Příkazy .menu, .repair, .online a .whoami přímo ve hře.",
  "Automatické eventy TvT, CTF a Deathmatch každé dvě hodiny.",
  "Vault a warehouse s vyhledáváním, sdílené v rámci účtu.",
];

const rules = [
  {
    title: "Jeden hráč, jeden box navíc",
    body: "Povolený je maximálně jeden pomocný klient. Multibox farmy v hromadném PvP jsou důvod k banu celého účtu i IP.",
  },
  {
    title: "Žádné boty a automatizace",
    body: "Adrenaline, L2Walker a jakýkoli externí skript znamenají trvalý ban bez varování. Rozhodnutí GM týmu je konečné.",
  },
  {
    title: "Bugy hlas, nezneužívej",
    body: "Nahlášená chyba se odměňuje, zneužitá se trestá. Duplikované předměty a adena se odebírají celému řetězci.",
  },
  {
    title: "Slušnost v chatu",
    body: "Rasismus, výhrůžky a sdílení osobních údajů znamenají mute a při opakování ban. PvP trash-talk v mezích je v pořádku.",
  },
  {
    title: "Obchod jen v rámci hry",
    body: "Prodej účtů a předmětů za skutečné peníze je zakázaný. Podvedeným hráčům v takovém případě nepomůžeme.",
  },
];

export default async function ServerPage() {
  const status = await getServerStatus();

  return (
    <>
      <PageHeader
        eyebrow="Nastavení světa"
        title="Server"
        description="Všechno, co potřebuješ vědět, než poprvé vstoupíš do Aden. Rates, pravidla i technické detaily na jednom místě."
      />

      <Section id="stav" className="pt-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile
            label="Stav"
            value={status.online ? "Online" : "Offline"}
            note={`Uptime ${status.uptimeHours} h`}
          />
          <StatTile
            label="Hráčů ve světě"
            value={status.players.toLocaleString("cs-CZ")}
            note={`Rekord ${status.peak.toLocaleString("cs-CZ")}`}
          />
          <StatTile
            label="Registrovaných účtů"
            value={status.accounts.toLocaleString("cs-CZ")}
            note="Skutečný počet z databáze"
          />
          <StatTile label="Chronicle" value="C6" note={site.chronicle} />
        </div>
      </Section>

      <Section id="rates" className="border-y border-gold-500/12 bg-ink-900/40">
        <SectionHeading
          eyebrow="Multiplikátory"
          title="Rates"
          description="Nízké rates, ale bez zbytečného přešlapování. Cesta na 80. level je maraton, ne trest."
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

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {enchantRates.map((rate) => (
            <StatTile key={rate.label} label={rate.label} value={rate.value} />
          ))}
        </div>
      </Section>

      <Section id="nastaveni">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Panel className="cb-clip p-8 sm:p-10">
            <h2 className="cb-display text-2xl font-bold text-gold-200">
              Technické nastavení
            </h2>
            <dl className="mt-8 divide-y divide-gold-500/12">
              {worldSettings.map((setting) => (
                <div
                  key={setting.label}
                  className="flex items-baseline justify-between gap-6 py-3.5"
                >
                  <dt className="text-sm text-mist">{setting.label}</dt>
                  <dd className="cb-display text-right text-sm font-bold text-gold-200">
                    {setting.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel className="cb-clip p-8 sm:p-10">
            <h2 className="cb-display text-2xl font-bold text-gold-200">
              Quality of life
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              Úpravy, které šetří čas, ale nesahají na balanc Interlude.
            </p>
            <ul className="mt-8 space-y-4">
              {qualityOfLife.map((item) => (
                <li key={item} className="flex gap-3.5 text-sm text-parchment/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-400" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </Section>

      <Section
        id="pravidla"
        className="border-y border-gold-500/12 bg-ink-900/40"
      >
        <SectionHeading
          eyebrow="Kodex Aden"
          title="Pravidla serveru"
          description="Krátká, jasná a vymáhaná. Registrací účtu s nimi vyjadřuješ souhlas."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {rules.map((rule, index) => (
            <Panel key={rule.title} className="cb-clip p-7">
              <div className="flex items-start gap-4">
                <span className="cb-display flex h-9 w-9 shrink-0 items-center justify-center border border-gold-500/40 text-sm font-bold text-gold-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="cb-display text-base font-bold text-gold-200">
                    {rule.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">
                    {rule.body}
                  </p>
                </div>
              </div>
            </Panel>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/register" className="cb-btn cb-btn-primary cb-clip">
            Souhlasím, chci hrát
          </Link>
          <a
            href={site.discordUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="cb-btn cb-btn-ghost cb-clip"
          >
            <Icon name="discord" filled className="h-4 w-4" />
            Zeptat se na Discordu
          </a>
        </div>
      </Section>
    </>
  );
}
