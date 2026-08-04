import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ChangePasswordForm, LogoutButton } from "@/components/account-panels";
import { Icon } from "@/components/ornaments";
import { Panel } from "@/components/ui";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { accountPage, site } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Můj účet",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const dateFormat = new Intl.DateTimeFormat("cs-CZ", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const dateTimeFormat = new Intl.DateTimeFormat("cs-CZ", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default async function AccountPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const [characters, sessions] = await Promise.all([
    prisma.character.findMany({
      where: { userId: user.id },
      orderBy: { level: "desc" },
    }),
    prisma.session.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      {/* Hlavička účtu */}
      <Panel className="cb-clip cb-anim-rise relative overflow-hidden p-8 sm:p-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_100%_at_15%_0%,rgba(74,111,208,0.16),transparent_70%)]" />
        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <span className="flex h-16 w-16 shrink-0 rotate-45 items-center justify-center border border-gold-500/50 bg-ink-900/80">
              <span className="cb-display -rotate-45 text-xl font-bold text-gold-300">
                {user.username.slice(0, 2).toUpperCase()}
              </span>
            </span>
            <div>
              <p className="cb-eyebrow">
                {user.role === "PLAYER" ? "Hráčský účet" : user.role}
              </p>
              <h1 className="cb-display cb-gold-text mt-2 text-3xl font-bold">
                {user.username}
              </h1>
              <p className="mt-2 text-sm text-mist">{user.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/download" className="cb-btn cb-btn-primary cb-clip">
              <Icon name="download" className="h-4 w-4" />
              Stáhnout klienta
            </Link>
            <LogoutButton>Odhlásit</LogoutButton>
          </div>
        </div>
      </Panel>

      {/* Přehledové dlaždice */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <InfoTile
          label="Účet založen"
          value={dateFormat.format(user.createdAt)}
          icon="scroll"
        />
        <InfoTile
          label="Poslední přihlášení"
          value={
            user.lastLoginAt
              ? dateTimeFormat.format(user.lastLoginAt)
              : "Právě teď"
          }
          icon="clock"
        />
        <InfoTile
          label="Postav na účtu"
          value={String(characters.length)}
          icon="users"
        />
        <InfoTile
          label="Aktivních relací"
          value={String(sessions.length)}
          icon="shield"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {/* Postavy */}
        <Panel className="cb-clip p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="cb-display text-xl font-bold text-gold-200">
              {accountPage.charactersTitle}
            </h2>
            <span className="text-xs uppercase tracking-[0.2em] text-mist/70">
              {site.season}
            </span>
          </div>

          {characters.length === 0 ? (
            <div className="mt-8 border border-dashed border-gold-500/25 px-6 py-12 text-center">
              <Icon
                name="sword"
                className="mx-auto h-8 w-8 text-gold-500/70"
              />
              <p className="cb-display mt-5 text-base font-bold text-gold-200">
                {accountPage.charactersEmptyTitle}
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-mist">
                {accountPage.charactersEmptyBody}
              </p>
              <Link
                href="/download"
                className="cb-btn cb-btn-ghost cb-clip mt-7"
              >
                {accountPage.charactersEmptyButton}
              </Link>
            </div>
          ) : (
            <ul className="mt-7 divide-y divide-gold-500/12">
              {characters.map((character) => (
                <li
                  key={character.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`h-2 w-2 rotate-45 ${
                        character.online ? "bg-gold-300" : "bg-ink-600"
                      }`}
                      title={character.online ? "Online" : "Offline"}
                    />
                    <div>
                      <p className="cb-display text-base font-bold text-gold-200">
                        {character.name}
                      </p>
                      <p className="text-xs text-mist">
                        {character.race} · {character.className}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-right">
                    <span>
                      <span className="block text-[0.55rem] uppercase tracking-[0.2em] text-mist">
                        Level
                      </span>
                      <span className="cb-display text-lg font-bold text-gold-300">
                        {character.level}
                      </span>
                    </span>
                    <span>
                      <span className="block text-[0.55rem] uppercase tracking-[0.2em] text-mist">
                        PvP / PK
                      </span>
                      <span className="cb-display text-lg font-bold text-parchment">
                        {character.pvp} / {character.pk}
                      </span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Zabezpečení */}
        <Panel className="cb-clip p-8">
          <h2 className="cb-display text-xl font-bold text-gold-200">
            {accountPage.securityTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            {accountPage.securityBody}
          </p>

          <div className="mt-7">
            <ChangePasswordForm />
          </div>

          <div className="mt-9 border-t border-gold-500/15 pt-7">
            <h3 className="cb-display text-sm font-bold uppercase tracking-[0.16em] text-gold-300">
              {accountPage.devicesTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {sessions.map((session) => (
                <li
                  key={session.id}
                  className="flex items-start justify-between gap-3 text-xs"
                >
                  <span className="min-w-0 flex-1 truncate text-mist">
                    {session.userAgent ?? "Neznámé zařízení"}
                  </span>
                  <time
                    dateTime={session.createdAt.toISOString()}
                    className="shrink-0 text-mist/70"
                  >
                    {dateTimeFormat.format(session.createdAt)}
                  </time>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <LogoutButton
                everywhere
                className="cb-btn cb-btn-ghost cb-clip w-full text-xs"
              >
                {accountPage.logoutEverywhere}
              </LogoutButton>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function InfoTile({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <Panel corners={false} className="cb-clip flex items-center gap-4 px-5 py-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold-500/30 text-gold-500">
        <Icon name={icon} className="h-4.5 w-4.5" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.58rem] uppercase tracking-[0.22em] text-mist">
          {label}
        </span>
        <span className="cb-display mt-1 block truncate text-sm font-bold text-gold-200">
          {value}
        </span>
      </span>
    </Panel>
  );
}
