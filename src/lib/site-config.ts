/**
 * VEŠKERÝ TEXT WEBU ŽIJE TADY.
 *
 * Komponenty jsou „hloupé" – jen vykreslují, co najdou v tomhle souboru.
 * Když budeš měnit lore, jména ras, měst nebo rates, měň to jen tady.
 *
 * Lore níže je originální placeholder pro Corebound (vlastní svět Vharran,
 * vlastní rasy, města i bossové). Nahraď ho svým kánonem – struktura zůstane.
 */

// ---------------------------------------------------------------------------
// Základ
// ---------------------------------------------------------------------------

export const site = {
  name: "Corebound",
  tagline: "Kroniky rozlomeného jádra",
  /** Označení aktuální sezóny / éry světa – zobrazuje se v hlavičce. */
  season: "Sezóna I · Rozlom",
  /** Jméno herního světa. */
  world: "Vharran",
  /** Herní měna. */
  currency: "kory",
  description:
    "Nízkorate PvP MMORPG s vlastním světem Vharran. Poctivý grind, dobývání pevností a arénové souboje bez pay-to-win.",
  discordUrl: "https://discord.gg/corebound",
  clientDownloadUrl: "#stahnout",
  patchDownloadUrl: "#stahnout",
  /** Datum a čas startu serveru (ISO, UTC) – pohání odpočet na úvodní stránce. */
  grandOpening: "2026-09-12T18:00:00Z",
} as const;

export const navigation = [
  { href: "/", label: "Domů" },
  { href: "/server", label: "Server" },
  { href: "/news", label: "Novinky" },
  { href: "/download", label: "Stáhnout" },
] as const;

// ---------------------------------------------------------------------------
// Úvodní stránka
// ---------------------------------------------------------------------------

export const hero = {
  badge: "Start světa · 12. 9. 2026",
  lead: "Jádro Vharranu prasklo a jeho střepy dnes leží roztroušené po celém kontinentu. Postav se do čela řádu, obsazuj pevnosti a piš kroniku, kterou si svět bude pamatovat.",
  leadHighlight: "Nízké rates, poctivé PvP, žádné pay-to-win.",
  countdownLabel: "Do startu zbývá",
} as const;

export const rates = [
  { label: "EXP / SP", value: "×7", note: "plynulé tempo do 76. úrovně" },
  { label: "Kory", value: "×10", note: "bez inflace, s aukčním stropem" },
  { label: "Drop", value: "×8", note: "světoví bossové mimo multiplikátor" },
  { label: "Sběr surovin", value: "×8", note: "plná podpora řemeslné ekonomiky" },
  { label: "Úkoly", value: "×5", note: "odměna v korech ×5" },
  { label: "Bezpečný posil", value: "+4", note: "strop +16 na zbraně" },
] as const;

export const enchantRates = [
  { label: "Zbraně (svitek)", value: "62 %" },
  { label: "Zbroj (svitek)", value: "58 %" },
  { label: "Žehnaný svitek", value: "68 %" },
  { label: "Střepový svitek", value: "50 %" },
] as const;

export const features = [
  {
    title: "Vlastní svět, známé mechaniky",
    icon: "core",
    body: "Corebound stojí na osvědčeném hardcore základu – řády, obléhání, otevřené PvP – ale s vlastním lore, vlastními rasami i vlastním koncem hry.",
  },
  {
    title: "Obléhání každý týden",
    icon: "castle",
    body: "Devět pevností a dvoutýdenní cyklus. Držení území se počítá podle skutečné účasti, ne podle velikosti pokladny.",
  },
  {
    title: "Bez pay-to-win",
    icon: "shield",
    body: "V obchodě najdeš jen kosmetiku, změnu jména a servisní služby. Statistiky se za peníze koupit nedají.",
  },
  {
    title: "Anti-bot & anti-cheat",
    icon: "eye",
    body: "Vlastní ochrana klienta, serverová heuristika a aktivní tým dozorců. Farmy padají do 24 hodin.",
  },
  {
    title: "Stabilní jádro",
    icon: "bolt",
    body: "Vlastní serverový engine s přepsaným pathfindingem. Dedikované servery v Praze a Frankfurtu, ping pod 20 ms.",
  },
  {
    title: "Kvalitní život",
    icon: "scroll",
    body: "Automatický sběr, offline stánky, příkazy v chatu a posilovač do 76. úrovně. Nic, co by rozbilo balanc.",
  },
] as const;

/** Pět hratelných rodů světa Vharran. */
export const races = [
  {
    name: "Vhardi",
    role: "Univerzálnost",
    body: "Potomci prvních strážců Jádra. Nejširší výběr povolání a páteř každé obléhací výpravy.",
    accent: "from-gold-400/25",
  },
  {
    name: "Sylen",
    role: "Rychlost & podpora",
    body: "Dlouhověcí obyvatelé korun stromů. Nejlepší posilovači a úhyboví bojovníci ve hře.",
    accent: "from-arcane-400/25",
  },
  {
    name: "Nokturni",
    role: "Nájezdy",
    body: "Ti, kdo po rozlomení zůstali v temnotě pod povrchem. Nejvyšší jednorázové poškození v celém světě.",
    accent: "from-ember-500/20",
  },
  {
    name: "Grath",
    role: "Odolnost",
    body: "Kmenoví válečníci z popelových plání. Prorážejí formace a drží linii, dokud ostatní nedoběhnou.",
    accent: "from-ember-400/25",
  },
  {
    name: "Kovari",
    role: "Ekonomika",
    body: "Kovotepci z hlubinných hutí. Bez nich se ve Vharranu nevyrobí jediná relikvie páté třídy.",
    accent: "from-gold-300/25",
  },
] as const;

export const racesCta = {
  title: "Ještě váháš?",
  body: "Do 40. úrovně je změna povolání zdarma. Vyzkoušej si víc cest.",
  button: "Vstoupit do světa",
} as const;

export const roadmap = [
  {
    phase: "Fáze I",
    title: "Otevření světa",
    date: "12. 9. 2026",
    body: "Start serveru, zpřístupnění všech pěti měst, první obléhání po 14 dnech.",
  },
  {
    phase: "Fáze II",
    title: "Střepová válka",
    date: "Říjen 2026",
    body: "Spuštění cyklu Střepové války, otevření Popelových katakomb a prvních dvou světových bossů.",
  },
  {
    phase: "Fáze III",
    title: "Aréna ascendentů",
    date: "Listopad 2026",
    body: "První arénový cyklus, ascendentní schopnosti a přenosy zápasů přímo ze hry.",
  },
  {
    phase: "Fáze IV",
    title: "Rozlomený trůn",
    date: "Prosinec 2026",
    body: "Otevření Rozlomeného trůnu s Malgrathem, řemesla páté třídy a relikvijní šperky v plném dropu.",
  },
] as const;

export const homeSections = {
  features: {
    eyebrow: "Proč Corebound",
    title: "Hardcore MMO s vlastním světem",
    description:
      "Stavíme pro lidi, kterým chybí hry, kde má každý level cenu. Žádné zkratky, ale ani zbytečná frustrace.",
  },
  rates: {
    eyebrow: "Nastavení světa",
    title: "Rates a pravidla",
    description:
      "Vyvážené tak, aby cesta na 80. úroveň trvala měsíce, ne roky – a aby si jí hráč vážil.",
    button: "Kompletní nastavení serveru",
  },
  races: {
    eyebrow: "Volba cesty",
    title: "Pět rodů, jedna kronika",
    description:
      "Každý rod má ve Vharranu nezastupitelné místo – od kovarské ekonomiky po nokturnské nájezdy.",
  },
  news: {
    eyebrow: "Z kroniky",
    title: "Poslední zprávy",
    button: "Všechny novinky",
  },
  roadmap: {
    eyebrow: "Plán vývoje",
    title: "Cesta k Rozlomenému trůnu",
    description:
      "Obsah otevíráme postupně, aby měl každý kus světa svůj čas na scéně.",
  },
  cta: {
    eyebrow: "Jádro čeká",
    title: "Napiš svou kroniku",
    body: "Registrace zabere minutu, klienta stáhneš za deset. Zbytek už je na tobě a tvém řádu.",
    primary: "Vytvořit účet",
    primaryLoggedIn: "Můj účet",
    secondary: "Přidat se na Discord",
  },
} as const;

// ---------------------------------------------------------------------------
// Stránka /server
// ---------------------------------------------------------------------------

export const serverPage = {
  header: {
    eyebrow: "Nastavení světa",
    title: "Server",
    description:
      "Všechno, co potřebuješ vědět, než poprvé vstoupíš do Vharranu. Rates, pravidla i technické detaily na jednom místě.",
  },
  ratesSection: {
    eyebrow: "Multiplikátory",
    title: "Rates",
    description:
      "Nízké rates, ale bez zbytečného přešlapování. Cesta na 80. úroveň je maraton, ne trest.",
  },
  rulesSection: {
    eyebrow: "Kodex Vharranu",
    title: "Pravidla serveru",
    description:
      "Krátká, jasná a vymáhaná. Registrací účtu s nimi vyjadřuješ souhlas.",
    primary: "Souhlasím, chci hrát",
    secondary: "Zeptat se na Discordu",
  },
} as const;

export const worldSettings = [
  { label: "Sezóna", value: site.season },
  { label: "Max. postav na účet", value: "7" },
  { label: "Sloty na posily", value: "24 + 4 aury" },
  { label: "Délka posily", value: "2 hodiny" },
  { label: "Automatický sběr", value: "Ano (mimo světové bossy)" },
  { label: "Offline stánek", value: "Neomezeně, 24 h" },
  { label: "Druhá cesta", value: "Bez úkolu, max 3" },
  { label: "Ascendence", value: "Klasický úkol" },
  { label: "Kolize terénu", value: "Plná, včetně pathfindingu" },
  { label: "Lokalita serverů", value: "Praha & Frankfurt" },
  { label: "Ochrana", value: "Vlastní anti-bot + Smartguard" },
  { label: "Restarty", value: "Denně 06:00 (5 min)" },
] as const;

export const qualityOfLife = {
  title: "Kvalita života",
  description: "Úpravy, které šetří čas, ale nesahají na balanc světa.",
  items: [
    "Průvodci do všech pěti měst za symbolickou částku v korech.",
    "Správce povolání pro první tři profese, čtvrtá jen úkolem.",
    "Posilovač do 76. úrovně, poté už jen skutečná družina.",
    "Příkazy .menu, .oprava, .online a .kdojsem přímo ve hře.",
    "Automatické události každé dvě hodiny – týmový boj, vlajka, přeživší.",
    "Trezor a sklad s vyhledáváním, sdílené v rámci účtu.",
  ],
} as const;

export const rules = [
  {
    title: "Jeden hráč, jeden pomocník navíc",
    body: "Povolený je maximálně jeden pomocný klient. Farmy z více oken v hromadném PvP jsou důvod k banu celého účtu i IP.",
  },
  {
    title: "Žádní boti a automatizace",
    body: "Jakýkoli externí skript nebo makro znamená trvalý ban bez varování. Rozhodnutí týmu dozorců je konečné.",
  },
  {
    title: "Chyby hlas, nezneužívej",
    body: "Nahlášená chyba se odměňuje, zneužitá se trestá. Duplikované předměty a kory se odebírají celému řetězci.",
  },
  {
    title: "Slušnost v chatu",
    body: "Rasismus, výhrůžky a sdílení osobních údajů znamenají umlčení a při opakování ban. PvP popichování v mezích je v pořádku.",
  },
  {
    title: "Obchod jen v rámci hry",
    body: "Prodej účtů a předmětů za skutečné peníze je zakázaný. Podvedeným hráčům v takovém případě nepomůžeme.",
  },
] as const;

// ---------------------------------------------------------------------------
// Stránka /download
// ---------------------------------------------------------------------------

export const downloadPage = {
  header: {
    eyebrow: "Instalace",
    title: "Stáhnout",
    description:
      "Deset minut od stažení k první úrovni. Klient neinstaluje nic do registru a neběží mu na pozadí žádné skryté procesy.",
  },
  note: "Odkazy zatím míří na placeholder – doplň je v src/lib/site-config.ts, jakmile budou balíčky na CDN.",
  stepsSection: { eyebrow: "Krok za krokem", title: "Jak se dostat do hry" },
  requirementsTitle: "Systémové požadavky",
  troubleshootingTitle: "Časté potíže",
  supportButton: "Technická podpora",
} as const;

export const downloads = [
  {
    title: "Plný klient",
    size: "6,8 GB",
    body: "Kompletní klient Corebound se všemi zvuky a texturami. Rozbal a hraj.",
    primary: true,
    mirrors: ["Google Drive", "Torrent", "Praha CDN"],
  },
  {
    title: "Aktualizace klienta",
    size: "148 MB",
    body: "Pokud už klienta z bety máš, stačí ti tenhle balíček.",
    primary: false,
    mirrors: ["Google Drive", "Praha CDN"],
  },
] as const;

export const installSteps = [
  {
    title: "Založ si účet",
    body: "Bez účtu se do hry nepřihlásíš. Registrace trvá minutu a je zdarma.",
    action: { href: "/register", label: "Registrace" },
  },
  {
    title: "Stáhni balíček",
    body: "Vyber si plný klient, nebo jen aktualizaci, pokud už klienta na disku máš.",
  },
  {
    title: "Rozbal a nakopíruj",
    body: "Aktualizaci rozbal do kořenové složky hry a nabídku přepsání souborů potvrď.",
  },
  {
    title: "Spusť Corebound.exe",
    body: "Nespouštěj soubory z podsložky Bin – jen Corebound.exe zná adresu přihlašovacího serveru.",
  },
] as const;

export const requirements = [
  { label: "Systém", value: "Windows 10 / 11 (64bit)" },
  { label: "Procesor", value: "Intel Core i3 nebo lepší" },
  { label: "Paměť", value: "4 GB RAM (8 GB doporučeno)" },
  { label: "Grafika", value: "DirectX 11 kompatibilní, 2 GB VRAM" },
  { label: "Místo na disku", value: "12 GB volného prostoru" },
  { label: "Připojení", value: "Stabilní 5 Mbit/s" },
] as const;

export const troubleshooting = [
  {
    q: "Klient hlásí „Nelze se připojit k přihlašovacímu serveru“",
    a: "Zkontroluj, že spouštíš Corebound.exe a že ti firewall nebo antivirus neblokuje port 2106. Restart routeru řeší většinu případů.",
  },
  {
    q: "Hra spadne hned po spuštění",
    a: "Spusť klienta jako správce a v nastavení přepni vykreslování na DirectX 11. Instalace do Program Files bývá zdrojem problémů – přesuň hru jinam.",
  },
  {
    q: "Nefunguje mi přihlášení, i když heslo mám správně",
    a: "Jméno účtu je citlivé na velikost písmen. Pokud potíže trvají, změň si heslo v panelu účtu a zkus to znovu.",
  },
] as const;

// ---------------------------------------------------------------------------
// Registrace / přihlášení / účet
// ---------------------------------------------------------------------------

export const registerPage = {
  eyebrow: "Nový hráč",
  title: "Založit účet",
  subtitle:
    "Jeden účet pro web i pro hru. Žádné poplatky, žádné čekání na schválení.",
  asideEyebrow: "Tři kroky do hry",
  asideTitle: "Než se otevřou brány Ashmere",
  asideNote:
    "Heslo ukládáme výhradně jako bcrypt hash a relace držíme v databázi – kdykoli se dají odhlásit na všech zařízeních.",
  steps: [
    {
      icon: "users",
      title: "Založ účet",
      body: "Jméno účtu, e-mail a heslo. Stejné údaje použiješ i v herním klientovi.",
    },
    {
      icon: "download",
      title: "Stáhni klienta",
      body: "Plný balíček, nebo jen aktualizace, pokud už klienta z bety máš.",
    },
    {
      icon: "sword",
      title: "Vytvoř postavu",
      body: "Pět rodů, 30 povolání. Do 40. úrovně je změna cesty zdarma.",
    },
  ],
} as const;

export const loginPage = {
  eyebrow: "Vítej zpět",
  title: "Přihlášení",
  subtitle: "Zadej údaje svého herního účtu. Přihlášení platí 14 dní.",
} as const;

export const accountPage = {
  charactersTitle: "Postavy",
  charactersEmptyTitle: "Zatím žádná postava",
  charactersEmptyBody:
    "Postavy se sem propíšou automaticky, jakmile se poprvé přihlásíš do hry tímto účtem.",
  charactersEmptyButton: "Jak začít",
  securityTitle: "Zabezpečení",
  securityBody: "Stejné heslo používáš i pro přihlášení do herního klienta.",
  devicesTitle: "Přihlášená zařízení",
  logoutEverywhere: "Odhlásit ze všech zařízení",
} as const;

// ---------------------------------------------------------------------------
// Novinky a 404
// ---------------------------------------------------------------------------

export const newsPage = {
  eyebrow: "Z kroniky",
  title: "Novinky",
  description:
    "Co se ve Vharranu děje, co se chystá a co jsme právě opravili.",
  emptyTitle: "Kronika je zatím prázdná",
  relatedTitle: "Další z kroniky",
  backLink: "← Zpět na novinky",
} as const;

export const notFoundPage = {
  title: "Tahle cesta vede do prázdna",
  body: "Stránka, kterou hledáš, buď zmizela s rozlomením Jádra, nebo nikdy neexistovala. Zkus se vrátit na začátek.",
  primary: "Zpět domů",
  secondary: "Novinky",
} as const;

export const footer = {
  navTitle: "Navigace",
  playersTitle: "Hráčům",
  playerLinks: [
    { href: "/server#pravidla", label: "Pravidla serveru" },
    { href: "/server#rates", label: "Rates & nastavení" },
    { href: "/download", label: "Instalace klienta" },
    { href: "/register", label: "Založit účet" },
  ],
  legal: "Corebound je nezávislé MMORPG. Všechna práva vyhrazena.",
} as const;
