"use client";

import { useSyncExternalStore } from "react";

const UNITS = [
  { key: "days", label: "Dní" },
  { key: "hours", label: "Hodin" },
  { key: "minutes", label: "Minut" },
  { key: "seconds", label: "Sekund" },
] as const;

type Remaining = Record<(typeof UNITS)[number]["key"], number>;

/** Tik jednou za sekundu – externí zdroj času pro `useSyncExternalStore`. */
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

// Snapshot musí být mezi rendery stabilní, proto zaokrouhlujeme na sekundy.
const getSnapshot = () => Math.floor(Date.now() / 1000);

// Na serveru čas neznáme – odpočet se dopočítá až po hydrataci.
const getServerSnapshot = () => null;

function diff(nowSeconds: number, targetMs: number): Remaining {
  const total = Math.max(0, targetMs - nowSeconds * 1000);

  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor(total / 3_600_000) % 24,
    minutes: Math.floor(total / 60_000) % 60,
    seconds: Math.floor(total / 1000) % 60,
  };
}

export function Countdown({ target }: { target: string }) {
  const targetMs = new Date(target).getTime();
  const nowSeconds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const remaining = nowSeconds === null ? null : diff(nowSeconds, targetMs);

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {UNITS.map((unit) => (
        <div
          key={unit.key}
          className="cb-panel cb-clip px-2 py-3 text-center sm:px-4 sm:py-4"
        >
          <span className="cb-display block text-2xl font-bold text-gold-200 tabular-nums sm:text-3xl">
            {remaining ? String(remaining[unit.key]).padStart(2, "0") : "--"}
          </span>
          <span className="mt-1 block text-[0.55rem] uppercase tracking-[0.24em] text-mist">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
