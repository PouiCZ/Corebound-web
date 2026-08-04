import Link from "next/link";
import { Countdown } from "@/components/countdown";
import { CoreboundSigil, Icon, RuneCircle } from "@/components/ornaments";
import { site } from "@/lib/site-config";
import type { ServerStatus } from "@/lib/server-status";

export function Hero({
  status,
  isLoggedIn,
}: {
  status: ServerStatus;
  isLoggedIn: boolean;
}) {
  return (
    <section className="relative overflow-hidden">
      {/* Vrstvy pozadí: runový kruh, mlha nad obzorem a siluety věží. */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <RuneCircle className="cb-anim-rotate-slow absolute left-1/2 top-[-14%] h-[880px] w-[880px] -translate-x-1/2 opacity-45" />
        <div className="cb-anim-pulse-ring absolute left-1/2 top-[18%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-arcane-500/12 blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink-950 via-ink-950/85 to-transparent" />
        <TowerSilhouette />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-24 pt-20 sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="cb-anim-rise flex justify-center">
            <span className="inline-flex items-center gap-2.5 border border-gold-500/40 bg-ink-900/70 px-4 py-1.5 text-[0.62rem] uppercase tracking-[0.3em] text-gold-200 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-300" />
              </span>
              Grand Opening · 12. 9. 2026
            </span>
          </div>

          <div className="cb-anim-rise mt-9 flex justify-center [animation-delay:80ms]">
            <CoreboundSigil className="cb-anim-float h-16 w-16 drop-shadow-[0_0_28px_rgba(208,167,92,0.45)]" />
          </div>

          {/* Velikost i prostrkání škálujeme s šířkou, ať se nápis vejde i na mobil. */}
          <h1 className="cb-anim-rise cb-display cb-gold-text mt-7 text-[clamp(2.15rem,10.5vw,4.75rem)] font-black leading-[0.95] tracking-[0.08em] sm:tracking-[0.14em] [animation-delay:140ms]">
            COREBOUND
          </h1>

          <p className="cb-anim-rise cb-display mt-5 text-sm uppercase tracking-[0.44em] text-gold-400/90 sm:text-base [animation-delay:200ms]">
            {site.tagline}
          </p>

          <p className="cb-anim-rise mx-auto mt-8 max-w-xl text-[0.98rem] leading-relaxed text-mist [animation-delay:260ms]">
            Svět Aden se rozlomil a jeho jádro leží nestřežené. Postav se do čela
            klanu, dobývej hrady a piš kroniku, kterou si server bude pamatovat.{" "}
            <span className="text-parchment">
              Nízké rates, poctivé PvP, žádné pay-to-win.
            </span>
          </p>

          <div className="cb-anim-rise mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row [animation-delay:320ms]">
            <Link
              href={isLoggedIn ? "/account" : "/register"}
              className="cb-btn cb-btn-primary cb-clip w-full sm:w-auto"
            >
              <Icon name="sword" className="h-4 w-4" />
              {isLoggedIn ? "Můj účet" : "Založit účet zdarma"}
            </Link>
            <Link
              href="/download"
              className="cb-btn cb-btn-ghost cb-clip w-full sm:w-auto"
            >
              <Icon name="download" className="h-4 w-4" />
              Stáhnout klienta
            </Link>
          </div>

          <div className="cb-anim-rise mx-auto mt-14 max-w-md [animation-delay:400ms]">
            <p className="cb-eyebrow mb-4">Do startu zbývá</p>
            <Countdown target={site.grandOpening} />
          </div>
        </div>

        <div className="cb-anim-rise mt-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 [animation-delay:480ms]">
          <LiveStat
            icon="bolt"
            label="Stav serveru"
            value={status.online ? "Online" : "Offline"}
            accent={status.online}
          />
          <LiveStat
            icon="users"
            label="Hráčů ve světě"
            value={status.players.toLocaleString("cs-CZ")}
          />
          <LiveStat
            icon="core"
            label="Registrovaných účtů"
            value={status.accounts.toLocaleString("cs-CZ")}
          />
          <LiveStat
            icon="clock"
            label="Uptime"
            value={`${status.uptimeHours} h`}
          />
        </div>
      </div>
    </section>
  );
}

function LiveStat({
  icon,
  label,
  value,
  accent = false,
}: {
  icon: string;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="cb-panel cb-clip flex items-center gap-4 px-5 py-4">
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center border ${
          accent
            ? "border-gold-400/60 text-gold-300"
            : "border-gold-500/30 text-gold-500"
        }`}
      >
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.6rem] uppercase tracking-[0.24em] text-mist">
          {label}
        </span>
        <span className="cb-display mt-1 block truncate text-lg font-bold text-gold-200">
          {value}
        </span>
      </span>
    </div>
  );
}

/** Nízkopolygonová silueta hradeb Aden na spodním okraji hrdinské sekce. */
function TowerSilhouette() {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-56 w-full opacity-55"
    >
      <defs>
        <linearGradient id="cb-tower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#12151f" />
          <stop offset="100%" stopColor="#05060a" />
        </linearGradient>
      </defs>
      <path
        fill="url(#cb-tower)"
        d="M0 320V214l58-10v-42l16-9 16 9v42l52 8v-72l14-30 14 30v74l64 10v-96l18-34 18 34v100l70 8v-58l20-12 20 12v60l86 10v-124l24-44 24 44v128l92 8v-84l22-14 22 14v86l88 8v-102l26-46 26 46v106l84 8v-64l20-12 20 12v66l76 8v-40l18-10 18 10v42l70 8v106Z"
      />
      <path
        stroke="#b8873c"
        strokeOpacity="0.16"
        strokeWidth="1"
        fill="none"
        d="M0 214l58-10v-42l16-9 16 9v42l52 8v-72l14-30 14 30v74l64 10v-96l18-34 18 34v100l70 8v-58l20-12 20 12v60l86 10v-124l24-44 24 44v128l92 8v-84l22-14 22 14v86l88 8v-102l26-46 26 46v106l84 8v-64l20-12 20 12v66l76 8v-40l18-10 18 10v42l70 8"
      />
    </svg>
  );
}
