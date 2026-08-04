# Corebound — web MMO RPG serveru

Web pro MMORPG **Corebound** (svět Vharran). Prezentační stránky plus
plnohodnotný účtový systém (registrace, přihlášení, panel účtu) napojený na
databázi.

Vizuální styl: tmavý kámen, tepané zlato, zkosené rohy panelů, runové kruhy a
serifové nadpisy (Cinzel).

> **Text a lore.** Veškerý text webu žije v `src/lib/site-config.ts`.
> Komponenty jen vykreslují, co tam najdou – lore, jména rodů, měst, rates i
> popisky měň výhradně tam. Lore v repu je originální placeholder pro Corebound
> (svět Vharran, rody Vhardi / Sylen / Nokturni / Grath / Kovari); nahraď ho
> svým kánonem a struktura zůstane.

## Technologie

| Vrstva    | Volba                                                       |
| --------- | ----------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Server Components, Server Actions)  |
| Jazyk     | TypeScript                                                  |
| Styly     | Tailwind CSS v4 + vlastní design tokeny v `globals.css`     |
| Databáze  | Prisma 7 — SQLite (výchozí), snadno přepnutelné na Postgres |
| Hesla     | bcrypt (12 rounds)                                          |
| Relace    | JWT podepsaný přes `jose` v httpOnly cookie + záznam v DB   |
| Validace  | Zod 4                                                       |

## Rychlý start

```bash
npm install                       # závislosti + vygenerování Prisma klienta
cp .env.example .env              # a doplň SESSION_SECRET (viz níže)
npx prisma migrate dev            # vytvoří databázi a tabulky
npm run db:seed                   # naplní novinkami a demo účtem
npm run dev                       # http://localhost:3000
```

Vygenerování tajného klíče pro podpis relací:

```bash
openssl rand -base64 32
```

Výsledek vlož do `.env` jako `SESSION_SECRET`. Aplikace bez něj (nebo s klíčem
kratším než 32 znaků) záměrně spadne — není to volitelné nastavení.

Demo účet ze seedu: **demoplayer / demo1234**

## Skripty

| Příkaz               | Co dělá                        |
| -------------------- | ------------------------------ |
| `npm run dev`        | vývojový server                |
| `npm run build`      | produkční build                |
| `npm run start`      | spuštění produkčního buildu    |
| `npm run lint`       | ESLint                         |
| `npm run typecheck`  | `tsc --noEmit`                 |
| `npm run db:migrate` | vytvoří a aplikuje migraci     |
| `npm run db:deploy`  | aplikuje migrace v produkci    |
| `npm run db:seed`    | naplní ukázková data           |
| `npm run db:studio`  | Prisma Studio                  |
| `npm run db:reset`   | smaže a znovu vytvoří databázi |

## Struktura

```
prisma/
  schema.prisma          datový model (User, Session, Character, NewsPost)
  seed.ts                ukázková data
src/
  app/
    page.tsx             domovská stránka
    server/              rates, nastavení světa, pravidla
    news/                výpis novinek + detail (/news/[slug])
    download/            stažení klienta, postup instalace, FAQ
    register/, login/    registrace a přihlášení
    account/             chráněný panel účtu
    not-found.tsx        404
  components/            UI komponenty (hlavička, panely, formuláře, ornamenty)
  lib/
    prisma.ts            instance Prisma klienta
    session.ts           vytvoření/ověření/zrušení relace
    auth-actions.ts      server actions: registrace, login, logout, změna hesla
    validation.ts        Zod schémata
    site-config.ts       VEŠKERÝ TEXT WEBU (lore, rates, rody, roadmapa, odkazy)
    server-status.ts     stav světa
  proxy.ts               optimistické přesměrování /account a /login
```

## Jak funguje autentizace

1. Formulář volá **Server Action** (`src/lib/auth-actions.ts`), takže se heslo
   nikdy neobjeví v klientském bundlu.
2. Vstup se ověří Zod schématem, heslo se hashuje bcryptem (12 rounds).
3. Vytvoří se záznam v tabulce `Session` a do httpOnly cookie se uloží JWT,
   který obsahuje **jen ID relace** — žádná data o uživateli.
4. `getCurrentUser()` při každém požadavku ověří podpis, dohledá relaci v DB a
   zkontroluje expiraci. Relaci jde díky tomu kdykoli serverově zneplatnit
   (odhlášení ze všech zařízení, ban).
5. `src/proxy.ts` dělá jen levnou kontrolu přítomnosti cookie; skutečné ověření
   běží ve stránce, takže se z proxy nikdy nesahá na databázi.

Přihlášení schválně nerozlišuje mezi neexistujícím účtem a špatným heslem a
hash se porovnává i u neexistujícího účtu, aby z doby odpovědi nešlo zjistit,
která jména jsou obsazená.

## Přechod na PostgreSQL

1. `prisma/schema.prisma` → `datasource db { provider = "postgresql" }`
2. `npm install @prisma/adapter-pg pg`
3. `src/lib/prisma.ts` → vyměnit `PrismaBetterSqlite3` za `PrismaPg`
   (`new PrismaPg({ connectionString: process.env.DATABASE_URL })`)
4. `DATABASE_URL` v `.env` na connection string Postgresu
5. `npx prisma migrate dev`

## Co ještě není napojené

- **Online hráči a uptime** v `src/lib/server-status.ts` jsou zatím dopočítané
  z denní doby. Počet registrovaných účtů je skutečný. Až poběží login server,
  stačí přepsat tělo `getServerStatus()`.
- **Postavy** v panelu účtu se čtou z tabulky `Character`; propojení s herní
  databází je potřeba doplnit (import nebo pohled do herní DB).
- **Odkazy na stažení klienta** jsou placeholdery v `src/lib/site-config.ts`.

## Nasazení

Před nasazením do produkce:

- nastav `SESSION_SECRET` na náhodný klíč (jiný než ve vývoji),
- provozuj web přes HTTPS — cookie se v produkci posílá s příznakem `secure`,
- spusť migrace přes `npm run db:deploy`,
- zvaž rate limiting na `/login` a `/register` (na úrovni reverzní proxy).

---

Corebound je nezávislé MMORPG. Všechna práva vyhrazena.
