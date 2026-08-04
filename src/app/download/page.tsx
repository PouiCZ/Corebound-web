import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ornaments";
import { PageHeader, Panel, Section, SectionHeading } from "@/components/ui";
import {
  downloadPage,
  downloads,
  installSteps,
  requirements,
  site,
  troubleshooting,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Stáhnout",
  description: `Stáhni si klienta ${site.name} a začni hrát. Instalace krok za krokem.`,
};

export default function DownloadPage() {
  return (
    <>
      <PageHeader {...downloadPage.header} />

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
                href={
                  item.primary ? site.clientDownloadUrl : site.patchDownloadUrl
                }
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
          {downloadPage.note}
        </p>
      </Section>

      <Section id="postup" className="border-y border-gold-500/12 bg-ink-900/40">
        <SectionHeading {...downloadPage.stepsSection} />

        <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {installSteps.map((step, index) => (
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
                {"action" in step && step.action && (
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
              {downloadPage.requirementsTitle}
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
              {downloadPage.troubleshootingTitle}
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
              {downloadPage.supportButton}
            </a>
          </Panel>
        </div>
      </Section>
    </>
  );
}
