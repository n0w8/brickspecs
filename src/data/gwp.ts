import type { LocalizedString } from "./types";

/**
 * Aktuelle und angekündigte LEGO-Gratis-Beigaben (GWP = Gift with Purchase).
 * Redaktionell gepflegt; der Telegram-Watcher meldet neue Aktionen automatisch,
 * die dann hier eingepflegt werden.
 */
export interface GwpPromo {
  id: string;
  /** Setnummer der Beigabe, z. B. "40894" (null wenn unbekannt) */
  setNumber: string | null;
  name: LocalizedString;
  /** Bedingung, z. B. "Ab 180 EUR Einkaufswert im LEGO Shop" */
  condition: LocalizedString;
  shop: string;
  /** ISO-Datum Aktionsstart */
  startDate: string;
  /** ISO-Datum Aktionsende (null = bis Vorrat reicht / unbekannt) */
  endDate: string | null;
  /** Ungefährer Warenwert in EUR */
  valueEUR: number | null;
  imageUrl?: string;
  source: string;
  status: "confirmed" | "rumor";
  note?: LocalizedString;
}

// Stand: 28.12.2026. Recherchiert via StoneWars, Promobricks, Steine-Kanal,
// Jay's Brick Blog, Toys N Bricks, Brick Fanatics, Hoth Bricks und lego.com.
// Entfernt (ausgelaufen): Seeschlange 40912 und Flugzeug 5010053 (bis 12.07.),
// Ditto 40887 und Akte X Scullys Labor 40896 (LEGO Shop 01.-10.08.),
// Type-15 Shuttlepod 40768 (bis 31.08.), Lebkuchen-Weihnachtslaterne 40904
// (09.-16.12.). Mini-Weihnachtssterne 40903 lief nur vom 02.-08.12.2026 und
// ist daher nicht gelistet. Prosperity Lion 40976 ist laut Jay's Brick Blog
// kein GWP, sondern ein Kaufset. Jahr der Ziege 50028: Viele Quellen nennen
// noch den 23. oder 26.12.2026, StoneWars hat das am 23.12. korrigiert.
export const GWPS: GwpPromo[] = [
  {
    id: "40778-winter-gazebo",
    setNumber: "40778",
    name: {
      de: "Winterpavillon",
      en: "Winter Gazebo",
    },
    condition: {
      de: "Ab 150 EUR Einkaufswert im LEGO Onlineshop",
      en: "From 150 EUR spend at the LEGO online shop",
    },
    shop: "LEGO Shop",
    startDate: "2026-12-17",
    endDate: "2026-12-24",
    valueEUR: 22.99,
    imageUrl: "https://images.brickset.com/sets/images/40778-1.jpg",
    source: "lego.com / StoneWars / Steine-Kanal",
    status: "confirmed",
    note: {
      de: "245 Teile mit 3 Minifiguren. Neuauflage des GWP von Dezember 2025. Solange Vorrat reicht, ein Set pro Haushalt.",
      en: "245 pieces with 3 minifigures. Return of the December 2025 GWP. While stocks last, one set per household.",
    },
  },
  {
    id: "40776-hot-chocolate-stand",
    setNumber: "40776",
    name: {
      de: "Kakaostand",
      en: "Hot Chocolate Stand",
    },
    condition: {
      de: "Ab 150 EUR Einkaufswert im LEGO Onlineshop (Aktionsseite nennt 170 EUR)",
      en: "From 150 EUR spend at the LEGO online shop (promotion page states 170 EUR)",
    },
    shop: "LEGO Shop",
    startDate: "2026-12-26",
    endDate: "2026-12-31",
    valueEUR: 24.99,
    imageUrl: "https://images.brickset.com/sets/images/40776-1.jpg",
    source: "StoneWars / Brick-Tracker / Collectors Junkies",
    status: "confirmed",
    note: {
      de: "256 Teile mit 2 Minifiguren. Neuauflage des GWP von November 2025. Die Angaben zur Schwelle weichen ab: StoneWars und die Teilnahmebedingungen nennen 150 EUR, die Aktionsseite von LEGO 170 EUR; vor dem Kauf den Warenkorb prüfen. Der genaue Starttag ist nicht angegeben, die Aktion läuft seit kurz nach Weihnachten. Solange Vorrat reicht, ein Set pro Haushalt.",
      en: "256 pieces with 2 minifigures. Return of the November 2025 GWP. Reports on the threshold differ: StoneWars and the terms and conditions state 150 EUR, the LEGO promotion page 170 EUR; check the cart before buying. The exact start day is not given, the promotion has been running since just after Christmas. While stocks last, one set per household.",
    },
  },
  {
    id: "50038-parakeets-on-floral-branch",
    setNumber: "50038",
    name: {
      de: "Sittiche auf einem Blumenzweig",
      en: "Parakeets on Floral Branch",
    },
    condition: {
      de: "Ab 160 EUR Einkaufswert im LEGO Shop",
      en: "From 160 EUR spend at the LEGO Shop",
    },
    shop: "LEGO Shop",
    startDate: "2027-01-01",
    endDate: null,
    valueEUR: null,
    imageUrl: "https://images.brickset.com/sets/images/50038-1.jpg",
    source: "StoneWars / zusammengebaut / Jay's Brick Blog / Hoth Bricks",
    status: "confirmed",
    note: {
      de: "409 Teile, keine Minifiguren. Gilt online und in den LEGO Stores, ohne Einschränkung auf bestimmte Themenwelten. Enddatum und Warenwert sind noch nicht bekannt. Solange Vorrat reicht.",
      en: "409 pieces, no minifigures. Valid online and in LEGO Stores, with no restriction to specific themes. End date and value are not yet known. While stocks last.",
    },
  },
  {
    id: "50028-year-of-the-goat",
    setNumber: "50028",
    name: {
      de: "Jahr der Ziege",
      en: "Year of the Goat",
    },
    condition: {
      de: "Ab 70 EUR Einkaufswert im LEGO Shop",
      en: "From 70 EUR spend at the LEGO Shop",
    },
    shop: "LEGO Shop",
    startDate: "2027-01-21",
    endDate: "2027-01-31",
    valueEUR: null,
    imageUrl: "https://images.brickset.com/sets/images/50028-1.jpg",
    source: "StoneWars / Promobricks / Jay's Brick Blog",
    status: "confirmed",
    note: {
      de: "168 Teile, letztes Set der Tierkreiszeichen-Reihe. Zunächst war ein Start im Dezember 2026 angekündigt; laut StoneWars (Update vom 23.12.2026) war das ein Fehler von LEGO, die Aktion läuft erst im Januar. Laut Jay's Brick Blog zählen nur Einkäufe aus City, NINJAGO, Creator 3-in-1, Speed Champions, Friends und Frühlingsfest; andere Quellen nennen diese Einschränkung bisher nicht.",
      en: "168 pieces, final set in the Chinese Zodiac series. A December 2026 start was announced at first; according to StoneWars (update of 23 Dec 2026) this was an error by LEGO and the promotion only runs in January. According to Jay's Brick Blog, only purchases from City, NINJAGO, Creator 3-in-1, Speed Champions, Friends and Spring Festival count; other sources do not mention this restriction so far.",
    },
  },
  {
    id: "50029-ticket-booth",
    setNumber: "50029",
    name: {
      de: "Tickethäuschen",
      en: "Ticket Booth",
    },
    condition: {
      de: "Beim Kauf des Modular Buildings Uhrturm (11391) im LEGO Shop",
      en: "With purchase of the Clock Tower modular building (11391) at the LEGO Shop",
    },
    shop: "LEGO Shop",
    startDate: "2027-01-01",
    endDate: null,
    valueEUR: 24.99,
    imageUrl: "https://images.brickset.com/sets/images/50029-1.jpg",
    source: "StoneWars / zusammengebaut / Jay's Brick Blog",
    status: "confirmed",
    note: {
      de: "237 Teile mit 2 Minifiguren. Nur zum Uhrturm (11391) erhältlich, laut zusammengebaut online und in den LEGO Stores. Ein Enddatum ist nicht bekannt. Solange Vorrat reicht.",
      en: "237 pieces with 2 minifigures. Only available with the Clock Tower (11391), according to zusammengebaut online and in LEGO Stores. No end date is known. While stocks last.",
    },
  },
];
