import "server-only";

import { prisma } from "@/lib/prisma";

export type ServerStatus = {
  online: boolean;
  players: number;
  peak: number;
  accounts: number;
  uptimeHours: number;
  checkedAt: string;
};

/**
 * Stav herního světa.
 *
 * Počet registrovaných účtů je skutečný (z DB). Počet hráčů online je zatím
 * odvozený z denní doby – až poběží login server, nahraď tělo funkce dotazem
 * na jeho status endpoint / na tabulku `characters` herní databáze.
 */
export async function getServerStatus(): Promise<ServerStatus> {
  const accounts = await prisma.user.count();

  const now = new Date();
  const hour = now.getUTCHours();
  // Denní křivka aktivity s vrcholem kolem 19:00 UTC.
  const curve = Math.cos(((hour - 19) / 24) * Math.PI * 2);
  const players = Math.round(620 + curve * 380 + (now.getUTCMinutes() % 7) * 9);

  return {
    online: true,
    players,
    peak: 1487,
    accounts,
    uptimeHours: 412,
    checkedAt: now.toISOString(),
  };
}
