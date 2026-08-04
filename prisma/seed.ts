/**
 * Naplní databázi ukázkovým obsahem: novinky, demo účet a pár postav.
 * Spouští se přes `npm run db:seed`.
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
    slug: "grand-opening-12-9-2026",
    title: "Grand Opening: brány Aden se otevírají 12. září",
    category: "NEWS",
    excerpt:
      "Datum je potvrzené. Server startuje v pátek 12. 9. 2026 v 20:00 středoevropského času, hned s plnou mapou a všemi městy.",
    body: `Po devíti měsících vývoje a třech kolech uzavřené bety je datum na stole. Corebound startuje v pátek 12. září 2026 ve 20:00.

Start bude bez wipe, bez hlavy a paty i bez „early access“ pro donatéry. Všichni začínají ve stejnou vteřinu na stejné startovní čáře.

Co je připravené na den startu:
- Všechna města, vesnice i lovecké lokace bez uzamčení
- Kompletní A-grade craft, S-grade se otevírá s fází IV
- Sedm hradů, první sieges dva týdny po startu
- Vánoční a halloweenské eventy podle kalendáře

Registrace už běží, klienta si můžeš stáhnout kdykoli. Doporučujeme nenechávat stahování na poslední chvíli, plný balíček má skoro sedm gigabajtů.`,
    publishedAt: new Date("2026-07-28T10:00:00Z"),
  },
  {
    slug: "patch-1-0-4-balanc-a-geodata",
    title: "Patch 1.0.4 – balanc dýk, geodata v Antharas Lair",
    category: "UPDATE",
    excerpt:
      "Dýkaři dostali snížený crit rate proti cílům s vyšším P.Def, opravili jsme pathfinding v doupěti Antharase a mob spawn v Cruma Tower.",
    body: `Změny v balancu:
- Mortal Blow: crit rate proti cílům nad 3000 P.Def snížen o 8 %
- Backstab: úhel z 60° zúžen na 45°, poškození zvýšeno o 4 %
- Overlord: Seal of Blockade nyní správně stackuje s Chant of Victory
- Warsmith: šance na kritický craft zvýšena z 3 % na 5 %

Opravy světa:
- Antharas Lair: opraveno propadání mobů pod terén v západním křídle
- Cruma Tower 3F: spawn Krator's Bodyguards vrácen na retail hodnoty
- Ivory Tower: gatekeeper už neteleportuje doprostřed zdi

Změny jsou nasazené bez nutnosti stahovat nový patch – stačí restart klienta.`,
    publishedAt: new Date("2026-07-19T15:30:00Z"),
  },
  {
    slug: "event-lov-na-uhlikove-jiskry",
    title: "Event: Lov na uhlíkové jiskry",
    category: "EVENT",
    excerpt:
      "Od pátku padají z mobů uhlíkové jiskry. Vyměň je u eventního NPC v Giran za buffy, XP scrolly nebo kosmetické pláště.",
    body: `Rozlomené jádro roní jiskry po celém kontinentu. Každý mob v rozsahu ±8 levelů má šanci upustit Uhlíkovou jiskru.

Odměny u NPC Sparkkeeper v Giranu:
- 10 jisker → Scroll of Escape ×5
- 50 jisker → Blessed Scroll of Resurrection
- 200 jisker → EXP Rune 30 % na 24 hodin
- 1000 jisker → kosmetický plášť Emberbound (permanentní)

Event běží dva týdny a jiskry se po jeho skončení promění v prach. Neschovávej si je na později.`,
    publishedAt: new Date("2026-07-11T09:00:00Z"),
  },
  {
    slug: "jak-resime-boty",
    title: "Jak na Corebound řešíme boty",
    category: "NEWS",
    excerpt:
      "Za první měsíc uzavřené bety padlo 214 účtů. Popisujeme, jak detekce funguje a proč nebudeme zveřejňovat detaily.",
    body: `Detekce stojí na třech vrstvách: ochrana klienta, serverová heuristika a lidský dohled.

Klientská vrstva hlídá injektáž do procesu hry. Serverová sleduje vzorce pohybu, přesnost cílení a nepřirozeně pravidelné intervaly akcí. Poslední slovo má vždy GM tým – automat sám nikdy nebanuje.

Za první měsíc bety padlo 214 účtů, z toho 189 za Adrenaline a 25 za multibox farmy nad povolený limit. Odvolání vyřizujeme na Discordu do 48 hodin.

Konkrétní detekční pravidla nezveřejňujeme, a to schválně. Každý zveřejněný detail je návod, jak ho obejít.`,
    publishedAt: new Date("2026-06-30T12:00:00Z"),
  },
];

const demoCharacters = [
  {
    name: "Aurelian",
    className: "Phoenix Knight",
    race: "Human",
    level: 78,
    pvp: 412,
    pk: 9,
    online: true,
  },
  {
    name: "Nyxaris",
    className: "Shillien Templar",
    race: "Dark Elf",
    level: 76,
    pvp: 287,
    pk: 41,
    online: false,
  },
  {
    name: "Brakkos",
    className: "Fortune Seeker",
    race: "Dwarf",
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
  console.log(`✔ Demo účet: demoplayer / demo1234 (${demoCharacters.length} postavy)`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
