/**
 * Naplní databázi ukázkovým obsahem: novinky, demo účet a pár postav.
 * Spouští se přes `npm run db:seed`.
 *
 * Lore níže je placeholder pro svět Vharran – přepiš ho svým kánonem.
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const news = [
  {
    slug: "otevreni-sveta-12-9-2026",
    title: "Brány Ashmere se otevírají 12. září",
    category: "NEWS",
    excerpt:
      "Datum je potvrzené. Svět Vharran startuje v pátek 12. 9. 2026 ve 20:00 středoevropského času, hned s celou mapou a všemi pěti městy.",
    body: `Po devíti měsících vývoje a třech kolech uzavřené bety je datum na stole. Corebound startuje v pátek 12. září 2026 ve 20:00.

Start bude bez wipe, bez odstupňovaného přístupu i bez „early access" pro donátory. Všichni začínají ve stejnou vteřinu na stejné startovní čáře.

Co je připravené na den startu:
- Všech pět měst i všechny lovecké oblasti bez uzamčení
- Kompletní řemesla do čtvrté třídy, pátá se otevírá s fází IV
- Sedm pevností, první obléhání dva týdny po startu
- Sezónní události podle kalendáře

Registrace už běží, klienta si můžeš stáhnout kdykoli. Doporučujeme nenechávat stahování na poslední chvíli, plný balíček má skoro sedm gigabajtů.`,
    publishedAt: new Date("2026-07-28T10:00:00Z"),
  },
  {
    slug: "patch-1-0-4-balanc-a-kolize",
    title: "Patch 1.0.4 – balanc čepelí, kolize v Popelových katakombách",
    category: "UPDATE",
    excerpt:
      "Duskblade dostal snížený kritický zásah proti cílům s vyšší obranou, opravili jsme pathfinding v Popelových katakombách a rozmístění nepřátel ve Vyhaslé věži.",
    body: `Změny v balancu:
- Stínová rána: kritický zásah proti cílům nad 3000 obrany snížen o 8 %
- Úder zezadu: úhel z 60° zúžen na 45°, poškození zvýšeno o 4 %
- Warhorn Chieftain: Pečeť blokády nyní správně stackuje s Chorálem vítězství
- Forgewright: šance na kritickou výrobu zvýšena z 3 % na 5 %

Opravy světa:
- Popelové katakomby: opraveno propadání nepřátel pod terén v západním křídle
- Vyhaslá věž, 3. patro: rozmístění stráží vráceno na původní hodnoty
- Sylenna: průvodce už neteleportuje doprostřed hradby

Změny jsou nasazené bez nutnosti stahovat novou aktualizaci – stačí restart klienta.`,
    publishedAt: new Date("2026-07-19T15:30:00Z"),
  },
  {
    slug: "udalost-lov-na-strepy-jadra",
    title: "Událost: Lov na střepy Jádra",
    category: "EVENT",
    excerpt:
      "Od pátku padají z nepřátel střepy Jádra. Vyměň je u Strážce střepů v Duskvale za posily, svitky zkušeností nebo kosmetické pláště.",
    body: `Rozlomené Jádro roní střepy po celém kontinentu. Každý nepřítel v rozsahu ±8 úrovní má šanci upustit Střep Jádra.

Odměny u Strážce střepů v Duskvale:
- 10 střepů → Svitek úniku ×5
- 50 střepů → Žehnaný svitek vzkříšení
- 200 střepů → Runa zkušeností 30 % na 24 hodin
- 1000 střepů → kosmetický plášť Popelný závoj (trvalý)

Událost běží dva týdny a střepy se po jejím skončení promění v prach. Neschovávej si je na později.`,
    publishedAt: new Date("2026-07-11T09:00:00Z"),
  },
  {
    slug: "jak-resime-boty",
    title: "Jak na Corebound řešíme boty",
    category: "NEWS",
    excerpt:
      "Za první měsíc uzavřené bety padlo 214 účtů. Popisujeme, jak detekce funguje a proč nebudeme zveřejňovat detaily.",
    body: `Detekce stojí na třech vrstvách: ochrana klienta, serverová heuristika a lidský dohled.

Klientská vrstva hlídá zásahy do procesu hry. Serverová sleduje vzorce pohybu, přesnost cílení a nepřirozeně pravidelné intervaly akcí. Poslední slovo má vždy tým dozorců – automat sám nikdy nebanuje.

Za první měsíc bety padlo 214 účtů, z toho 189 za externí automatizaci a 25 za farmy z více oken nad povolený limit. Odvolání vyřizujeme na Discordu do 48 hodin.

Konkrétní detekční pravidla nezveřejňujeme, a to schválně. Každý zveřejněný detail je návod, jak ho obejít.`,
    publishedAt: new Date("2026-06-30T12:00:00Z"),
  },
];

const demoCharacters = [
  {
    name: "Aurelian",
    className: "Aegis Warden",
    race: "Vhardi",
    level: 78,
    pvp: 412,
    pk: 9,
    online: true,
  },
  {
    name: "Nyxaris",
    className: "Duskblade",
    race: "Nokturni",
    level: 76,
    pvp: 287,
    pk: 41,
    online: false,
  },
  {
    name: "Brakkos",
    className: "Forgewright",
    race: "Kovari",
    level: 71,
    pvp: 18,
    pk: 0,
    online: false,
  },
];

async function main() {
  for (const post of news) {
    await prisma.newsPost.upsert({
      where: { slug: post.slug },
      update: post,
      create: post,
    });
  }
  console.log(`✔ Novinky: ${news.length}`);

  const demoUser = await prisma.user.upsert({
    where: { username: "demoplayer" },
    update: {},
    create: {
      username: "demoplayer",
      email: "demo@corebound.gg",
      passwordHash: await bcrypt.hash("demo1234", 12),
      lastLoginAt: new Date(),
    },
  });

  for (const character of demoCharacters) {
    await prisma.character.upsert({
      where: { name: character.name },
      update: { ...character, userId: demoUser.id },
      create: { ...character, userId: demoUser.id },
    });
  }
  console.log(
    `✔ Demo účet: demoplayer / demo1234 (${demoCharacters.length} postavy)`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
