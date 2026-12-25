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

// Stand: 25.12.2026. Recherchiert via StoneWars, Promobricks, Steine-Kanal,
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
    id: "11391-clock-tower-gwp",
    setNumber: null,
    name: {
      de: "Ticket-Pavillon zum Modular Uhrturm (Name unbekannt)",
      en: "Ticket pavilion for the Clock Tower modular (name unknown)",
    },
    condition: {
      de: "Voraussichtlich zum Start des Modular Buildings Uhrturm (11391) im LEGO Shop; genaue Bedingung offen",
      en: "Expected at the launch of the Clock Tower modular building (11391) at the LEGO Shop; exact condition open",
    },
    shop: "LEGO Shop",
    startDate: "2027-01-01",
    endDate: null,
    valueEUR: null,
    source: "StoneWars / Hoth Bricks (Leak-Bild auf lego.com)",
    status: "rumor",
    note: {
      de: "Unbestätigt: Ein versehentlich auf lego.com veröffentlichtes Bild zeigt einen runden Ticket-Pavillon mit Fahrradständer und 2 Minifiguren. Hoth Bricks nennt die Setnummer 50029, eine zweite Quelle dafür fehlt. Teilezahl und Bedingung sind noch nicht bekannt, auch nicht, ob der Kauf von 11391 nötig ist; Start wohl mit dem Insiders-Vorverkauf von 11391 am 01.01.2027.",
      en: "Unconfirmed: an image published by mistake on lego.com shows a round ticket pavilion with a bike rack and 2 minifigures. Hoth Bricks gives the set number as 50029, but a second source is missing. Piece count and condition are not yet known, nor whether a purchase of 11391 is required; likely starting with the Insiders pre-sale of 11391 on 1 Jan 2027.",
    },
  },
];
