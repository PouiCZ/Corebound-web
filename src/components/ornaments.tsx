import type { SVGProps } from "react";

/** Znak Corebound – rozlomené jádro sevřené v kosočtverci. */
export function CoreboundSigil({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id="cb-sigil-gold" x1="24" y1="2" x2="24" y2="46">
          <stop offset="0%" stopColor="#fbf3dd" />
          <stop offset="45%" stopColor="#e0c07d" />
          <stop offset="100%" stopColor="#8f6528" />
        </linearGradient>
        <radialGradient id="cb-sigil-core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#cfe1ff" />
          <stop offset="55%" stopColor="#6d9bf0" />
          <stop offset="100%" stopColor="#22305e" />
        </radialGradient>
      </defs>
      <path
        d="M24 2 44 24 24 46 4 24Z"
        stroke="url(#cb-sigil-gold)"
        strokeWidth="1.6"
      />
      <path
        d="M24 8.5 37.5 24 24 39.5 10.5 24Z"
        stroke="url(#cb-sigil-gold)"
        strokeWidth="0.9"
        opacity="0.6"
      />
      <path d="M24 13 31 24 24 35 17 24Z" fill="url(#cb-sigil-core)" opacity="0.9" />
      <path
        d="M24 13 24 35"
        stroke="#05060a"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20.5 21.5 27.5 26.5"
        stroke="#fbf3dd"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

/** Dekorativní runový kruh za hrdinským blokem. */
export function RuneCircle({ className }: { className?: string }) {
  const runes = Array.from({ length: 24 });

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="200"
        cy="200"
        r="196"
        stroke="#b8873c"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      <circle
        cx="200"
        cy="200"
        r="168"
        stroke="#b8873c"
        strokeOpacity="0.4"
        strokeWidth="0.7"
        strokeDasharray="2 10"
      />
      <circle
        cx="200"
        cy="200"
        r="132"
        stroke="#4a6fd0"
        strokeOpacity="0.3"
        strokeWidth="1"
      />
      <circle
        cx="200"
        cy="200"
        r="96"
        stroke="#b8873c"
        strokeOpacity="0.28"
        strokeWidth="0.7"
        strokeDasharray="14 8"
      />
      {runes.map((_, index) => {
        const angle = (index / runes.length) * Math.PI * 2;
        const x = 200 + Math.cos(angle) * 150;
        const y = 200 + Math.sin(angle) * 150;

        return (
          <rect
            key={index}
            x={x - 3}
            y={y - 3}
            width="6"
            height="6"
            fill="#d0a75c"
            fillOpacity={index % 3 === 0 ? "0.55" : "0.2"}
            transform={`rotate(45 ${x} ${y})`}
          />
        );
      })}
      <path
        d="M200 40 330 200 200 360 70 200Z"
        stroke="#b8873c"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      <path
        d="M60 200 340 200M200 60 200 340"
        stroke="#4a6fd0"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Zlatý oddělovač s kosočtvercem – používá se mezi sekcemi. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`cb-divider ${className}`}>
      <span className="inline-block h-1.5 w-1.5 rotate-45 bg-gold-400/80" />
    </div>
  );
}

const iconPaths: Record<string, React.ReactNode> = {
  sword: (
    <>
      <path d="M19 3 11 11m0 0-2.5 2.5a2 2 0 0 0 0 2.83l1.17 1.17a2 2 0 0 0 2.83 0L15 15m-4-4 4 4m4-12h2v2m-2-2v2h-2" />
      <path d="M8.5 15.5 5 19l-2-2 3.5-3.5" />
    </>
  ),
  castle: (
    <>
      <path d="M3 21h18M4 21V9l2 1.5V7l2 1.5V5l2 2h4l2-2v3.5L18 7v3.5L20 9v12" />
      <path d="M10 21v-4a2 2 0 1 1 4 0v4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  core: (
    <>
      <path d="M12 2 21 12l-9 10L3 12 12 2Z" />
      <path d="M12 7.5 16.5 12 12 16.5 7.5 12 12 7.5Z" />
    </>
  ),
  scroll: (
    <>
      <path d="M6 3h11a2 2 0 0 1 2 2v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z" />
      <path d="M8 8h7M8 12h7M8 16h4" />
    </>
  ),
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 5.5a3.2 3.2 0 0 1 0 5M18 20a6.6 6.6 0 0 0-2-4.7" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.5l3.5 2" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </>
  ),
  discord: (
    <path d="M18.9 6.4A15 15 0 0 0 15.3 5l-.4.8a12 12 0 0 0-5.8 0L8.7 5a15 15 0 0 0-3.6 1.4C2.9 10 2.3 13.5 2.6 17a15 15 0 0 0 4.5 2l.9-1.5a9.5 9.5 0 0 1-1.5-.8l.4-.3a10.7 10.7 0 0 0 9.2 0l.4.3c-.5.3-1 .6-1.5.8l.9 1.5a15 15 0 0 0 4.5-2c.4-4-.6-7.5-2.5-10.6ZM9 14.4c-.9 0-1.6-.8-1.6-1.9S8.1 10.6 9 10.6s1.6.9 1.6 1.9-.7 1.9-1.6 1.9Zm6 0c-.9 0-1.6-.8-1.6-1.9s.7-1.9 1.6-1.9 1.6.9 1.6 1.9-.7 1.9-1.6 1.9Z" />
  ),
};

export function Icon({
  name,
  className = "h-6 w-6",
  filled = false,
}: {
  name: keyof typeof iconPaths | string;
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {iconPaths[name] ?? iconPaths.core}
    </svg>
  );
}
