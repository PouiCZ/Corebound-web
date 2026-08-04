/**
 * Statická konfigurace serveru – vše, co se nemění request od requestu.
 * Rates, chronicle a odkazy uprav tady, promítne se do celého webu.
 */

export const site = {
  name: "Corebound",
  tagline: "Kroniky rozlomeného jádra",
  chronicle: "Interlude C6",
  description:
    "Nízkorate PvP server v duchu Lineage II: Interlude. Poctivý grind, živé sieges a olympiáda bez pay-to-win.",
  discordUrl: "https://discord.gg/corebound",
  clientDownloadUrl: "#stahnout",
  patchDownloadUrl: "#stahnout",
  grandOpening: "2026-09-12T18:00:00Z",
} as const;

export const navigation = [
  { href: "/", label: "Domů" },
  { href: "/server", label: "Server" },
  { href: "/news", label: "Novinky" },
  { href: "/download", label: "Stáhnout" },
] as const;

export const rates = [
  { label: "EXP / SP", value: "×7", note: "plynulé tempo do 76. levelu" },
  { label: "Adena", value: "×10", note: "bez inflace, s aukčním stropem" },
  { label: "Drop", value: "×8", note: "raid bossové mimo multiplikátor" },
  { label: "Spoil", value: "×8", note: "plná podpora Dwarf ekonomiky" },
  { label: "Quest drop", value: "×5", note: "reward adena ×5" },
  { label: "Safe enchant", value: "+4", note: "max +16 na zbraně" },
] as const;

export const enchantRates = [
  { label: "Zbraně (scroll)", value: "62 %" },
  { label: "Brnění (scroll)", value: "58 %" },
  { label: "Blessed scroll", value: "68 %" },
  { label: "Crystal scroll", value: "50 %" },
] as const;

export const features = [
  {
    title: "Klasický Interlude",
    icon: "sword",
    body: "Žádné retail-like experimenty. Subclass, noblesse, Seven Signs a Olympiáda přesně tak, jak si je pamatuješ z C6.",
  },
  {
    title: "Sieges každý týden",
    icon: "castle",
    body: "Devět hradů, dvoutýdenní cyklus a clan hall aukce. Territory wars s odměnami vázanými na skutečnou účast.",
  },
  {
    title: "Bez pay-to-win",
    icon: "shield",
    body: "V donate shopu najdeš jen kosmetiku, změnu jména a servisní služby. Statistiky se za peníze koupit nedají.",
  },
  {
    title: "Anti-bot & anti-cheat",
    icon: "eye",
    body: "Vlastní ochrana klienta, serverová heuristika a aktivní GM tým. Adena farmy padají do 24 hodin.",
  },
  {
    title: "Stabilní jádro",
    icon: "core",
    body: "Vlastní fork L2J s přepsaným geodata enginem. Dedikované servery v Praze a Frankfurtu, ping pod 20 ms.",
  },
  {
    title: "Kvalitní život",
    icon: "scroll",
    body: "Auto-loot, offline shop, .menu příkazy, buffer do 76. levelu a globální gatekeeper. Nic, co by rozbilo balanc.",
  },
] as const;

export const classes = [
  {
    name: "Human",
    role: "Univerzálnost",
    body: "Rytíři a mágové s nejširším výběrem povolání. Páteř každé sieges party.",
    accent: "from-gold-400/25",
  },
  {
    name: "Elf",
    role: "Rychlost & podpora",
    body: "Nejlepší buffery a evasion tanky. Elven Elder drží raidy nad vodou.",
    accent: "from-arcane-400/25",
  },
  {
    name: "Dark Elf",
    role: "Nájezdy",
    body: "Nejvyšší burst v hře. Phantom Ranger a Shillien Templar rozhodují PvP.",
    accent: "from-ember-500/20",
  },
  {
    name: "Orc",
    role: "Odolnost",
    body: "Tyrant a Destroyer prorážejí formace, Overlord drží klan při životě.",
    accent: "from-ember-400/25",
  },
  {
    name: "Dwarf",
    role: "Ekonomika",
    body: "Warsmith a Bounty Hunter řídí trh. Bez nich se neuvaří jediný S-grade.",
    accent: "from-gold-300/25",
  },
] as const;

export const roadmap = [
  {
    phase: "Fáze I",
    title: "Grand Opening",
    date: "12. 9. 2026",
    body: "Start serveru, otevření všech měst, první castle sieges po 14 dnech.",
    state: "upcoming",
  },
  {
    phase: "Fáze II",
    title: "Seven Signs",
    date: "Říjen 2026",
    body: "Spuštění Seven Signs cyklu, Necropolis a Catacombs, Anakim a Lilith.",
    state: "planned",
  },
  {
    phase: "Fáze III",
    title: "Olympiáda & Hero",
    date: "Listopad 2026",
    body: "První olympijský cyklus, hero skilly a Grand Olympiad broadcast.",
    state: "planned",
  },
  {
    phase: "Fáze IV",
    title: "Frintezza",
    date: "Prosinec 2026",
    body: "Otevření Last Imperial Tomb, S-grade craft a epické šperky ve full dropu.",
    state: "planned",
  },
] as const;
