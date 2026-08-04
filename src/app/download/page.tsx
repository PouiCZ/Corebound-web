import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ornaments";
import { PageHeader, Panel, Section, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Stáhnout",
  description:
    "Stáhni si klienta Lineage II Interlude a patch pro server Corebound. Instalace krok za krokem.",
};

const downloads = [
  {
    title: "Plný klient + patch",
    size: "6,8 GB",
    body: "Kompletní Interlude klient s už zabudovaným patchem. Rozbal a hraj.",
    primary: true,
    mirrors: ["Google Drive", "Torrent", "Praha CDN"],
  },
  {
    title: "Samotný patch",
    size: "148 MB",
    body: "Pokud už Interlude klient (C6) máš, stačí ti tenhle balíček.",
    primary: false,
    mirrors: ["Google Drive", "Praha CDN"],
  },
];

const steps = [
  {
    title: "Založ si účet",
    body: "Bez účtu se do hry nepřihlásíš. Registrace trvá minutu a je zdarma.",
    action: { href: "/register", label: "Registrace" },
  },
  {
    title: "Stáhni balíček",
    body: "Vyber si plný klient, nebo jen patch, pokud Interlude už na disku máš.",
  },
  {
    title: "Rozbal a nakopíruj",
    body: "Patch rozbal do kořenové složky hry a nabídku přepsání souborů potvrď.",
  },
  {
    title: "Spusť Corebound.exe",
    body: "Nepoužívej původní l2.exe – neobsahuje adresu našeho login serveru.",
  },
];

const requirements = [
  { label: "Systém", value: "Windows 10 / 11 (64bit)" },
  { label: "Procesor", value: "Intel Core i3 nebo lepší" },
  { label: "Paměť", value: "4 GB RAM (8 GB doporučeno)" },
  { label: "Grafika", value: "DirectX 9 kompatibilní, 1 GB VRAM" },
  { label: "Místo na disku", value: "12 GB volného prostoru" },
  { label: "Připojení", value: "Stabilní 5 Mbit/s" },
];

const troubleshooting = [
  {
    q: "Klient hlásí „Cannot connect to login server“",
    a: "Zkontroluj, že spouštíš Corebound.exe a že ti firewall nebo antivirus neblokuje port 2106. Restart routeru řeší většinu případů.",
  },
  {
    q: "Hra spadne hned po spuštění",
    a: "Spusť klienta jako správce a v System/l2.ini nastav grafiku na DirectX 9. Instalace do Program Files bývá zdrojem problémů – přesuň hru jinam.",
  },
  {
    q: "Nefunguje mi přihlášení, i když heslo mám správně",
    a: "Jméno účtu je citlivé na velikost písmen. Pokud potíže trvají, změň si heslo v panelu účtu a zkus to znovu.",
  },
];

export default function DownloadPage() {
  return (
    <>
      <PageHeader
        eyebrow="Instalace"
        title="Stáhnout"
        description="Deset minut od stažení k prvnímu levelu. Klient je čistý Interlude C6, žádné úpravy registru ani skryté procesy."
      />

      <Section id="stahnout" className="pt-4">
        <div className="grid gap-4 md:grid-cols-2">
          {downloads.map((item) => (
            <Panel key={item.title} className="cb-clip flex flex-col p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center border border-gold-500/40 text-gold-400">
                  <Icon name="download" className="h-6 w-6" />
                </span>
                <span className="cb-display text-xs uppercase tracking-[0.2em] text-mist">
                  {item.size}
                </span>
              </div>

              <h2 className="cb-display mt-6 text-xl font-bold text-gold-200">
                {item.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">
                {item.body}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.mirrors.map((mirror) => (
                  <span
                    key={mirror}
                    className="border border-gold-500/25 px-2.5 py-1 text-[0.58rem] uppercase tracking-[0.18em] text-mist"
                  >
                    {mirror}
                  </span>
                ))}
              </div>

              <a
                href={item.primary ? site.clientDownloadUrl : site.patchDownloadUrl}
                className={`cb-btn cb-clip mt-7 w-full ${
                  item.primary ? "cb-btn-primary" : "cb-btn-ghost"
                }`}
              >
                Stáhnout
              </a>
            </Panel>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-mist/70">
          Odkazy zatím míří na placeholder – doplň je v{" "}
          <code className="text-gold-400">src/lib/site-config.ts</code>, jakmile
          budou balíčky na CDN.
        </p>
      </Section>

      <Section
        id="postup"
        className="border-y border-gold-500/12 bg-ink-900/40"
      >
        <SectionHeading
          eyebrow="Krok za krokem"
          title="Jak se dostat do hry"
        />

        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Panel className="cb-clip flex h-full flex-col p-7">
                <span className="cb-display text-4xl font-black text-gold-500/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="cb-display mt-4 text-base font-bold text-gold-200">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">
                  {step.body}
                </p>
                {step.action && (
                  <Link
                    href={step.action.href}
                    className="cb-display mt-5 text-xs uppercase tracking-[0.2em] text-gold-400 hover:text-gold-200"
                  >
                    {step.action.label} →
                  </Link>
                )}
              </Panel>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="pozadavky">
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel className="cb-clip p-8 sm:p-10">
            <h2 className="cb-display text-2xl font-bold text-gold-200">
              Systémové požadavky
            </h2>
            <dl className="mt-8 divide-y divide-gold-500/12">
              {requirements.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-6 py-3.5"
                >
                  <dt className="text-sm text-mist">{item.label}</dt>
                  <dd className="text-right text-sm text-parchment">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel className="cb-clip p-8 sm:p-10">
            <h2 className="cb-display text-2xl font-bold text-gold-200">
              Časté potíže
            </h2>
            <div className="mt-8 space-y-6">
              {troubleshooting.map((item) => (
                <div key={item.q}>
                  <h3 className="text-sm font-semibold text-gold-300">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={site.discordUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="cb-btn cb-btn-ghost cb-clip mt-9"
            >
              <Icon name="discord" filled className="h-4 w-4" />
              Technická podpora
            </a>
          </Panel>
        </div>
      </Section>
    </>
  );
}
