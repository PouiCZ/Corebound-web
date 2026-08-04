import type { ReactNode } from "react";
import { Divider } from "@/components/ornaments";

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="cb-eyebrow">{eyebrow}</p>
      <h2 className="cb-display mt-4 text-3xl font-bold text-gold-50 sm:text-4xl">
        {title}
      </h2>
      {centered && <Divider className="mt-6" />}
      {description && (
        <p className="mt-5 text-[0.97rem] leading-relaxed text-mist">
          {description}
        </p>
      )}
    </div>
  );
}

/** Titulní blok podstránek. */
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden border-b border-gold-500/12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_120%_at_50%_-20%,rgba(74,111,208,0.18),transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <p className="cb-eyebrow cb-anim-rise">{eyebrow}</p>
        <h1 className="cb-display cb-gold-text cb-anim-rise mt-4 text-4xl font-black tracking-[0.1em] sm:text-6xl [animation-delay:80ms]">
          {title}
        </h1>
        <p className="cb-anim-rise mx-auto mt-6 max-w-2xl text-[0.97rem] leading-relaxed text-mist [animation-delay:160ms]">
          {description}
        </p>
      </div>
    </div>
  );
}

export function Panel({
  children,
  className = "",
  corners = true,
}: {
  children: ReactNode;
  className?: string;
  corners?: boolean;
}) {
  return (
    <div className={`cb-panel ${corners ? "cb-corners" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function StatTile({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="cb-panel cb-clip px-6 py-7 text-center transition-transform duration-300 hover:-translate-y-1">
      <p className="text-[0.62rem] uppercase tracking-[0.28em] text-mist">
        {label}
      </p>
      <p className="cb-display cb-gold-text mt-3 text-3xl font-bold">{value}</p>
      {note && <p className="mt-2 text-xs leading-relaxed text-mist/80">{note}</p>}
    </div>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  const map: Record<string, { label: string; className: string }> = {
    NEWS: { label: "Novinka", className: "border-gold-500/50 text-gold-300" },
    UPDATE: {
      label: "Update",
      className: "border-arcane-500/60 text-arcane-300",
    },
    EVENT: { label: "Event", className: "border-ember-500/60 text-ember-400" },
  };

  const badge = map[category] ?? map.NEWS;

  return (
    <span
      className={`border px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.22em] ${badge.className}`}
    >
      {badge.label}
    </span>
  );
}

export function FormError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;

  return (
    <ul className="mt-2 space-y-1 text-xs text-[#e2796c]">
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );
}

export function Alert({
  tone = "error",
  children,
}: {
  tone?: "error" | "success" | "info";
  children: ReactNode;
}) {
  const tones = {
    error: "border-[#b4453a]/60 bg-[#b4453a]/12 text-[#f0a79c]",
    success: "border-gold-500/60 bg-gold-500/12 text-gold-200",
    info: "border-arcane-500/60 bg-arcane-500/12 text-arcane-300",
  } as const;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`cb-clip border px-4 py-3 text-sm ${tones[tone]}`}
    >
      {children}
    </div>
  );
}
