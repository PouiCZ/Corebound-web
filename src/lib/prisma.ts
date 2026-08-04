import "server-only";

import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";

/**
 * Přechod na PostgreSQL:
 *   1. `datasource db { provider = "postgresql" }` v prisma/schema.prisma
 *   2. `npm i @prisma/adapter-pg pg`
 *   3. zde:  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
 *   4. `npx prisma migrate dev`
 */
function createPrismaClient() {
  const adapter = new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  });

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

// V dev módu drží Next.js modul napříč hot-reloady – bez cache by vznikalo
// nové spojení při každé změně souboru.
const globalForPrisma = globalThis as unknown as {
  prisma?: ReturnType<typeof createPrismaClient>;
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
