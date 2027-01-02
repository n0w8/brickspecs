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

// Stand: 02.01.2027. Recherchiert via StoneWars, Promobricks, Steine-Kanal,
// Jay's Brick Blog, Toys N Bricks, Brick Fanatics, Hoth Bricks und lego.com.
// Entfernt (ausgelaufen): Seeschlange 40912 und Flugzeug 5010053 (bis 12.07.),
// Ditto 40887 und Akte X Scullys Labor 40896 (LEGO Shop 01.-10.08.),
// Type-15 Shuttlepod 40768 (bis 31.08.), Lebkuchen-Weihnachtslaterne 40904
// (09.-16.12.), Winterpavillon 40778 (bis 24.12.). Mini-Weihnachtssterne 40903 lief nur vom 02.-08.12.2026 und
// ist daher nicht gelistet. Prosperity Lion 40976 ist laut Jay's Brick Blog
// kein GWP, sondern ein Kaufset. Jahr der Ziege 50028: Viele Quellen nennen
// noch den 23. oder 26.12.2026, StoneWars hat das am 23.12. korrigiert.
// Sittiche auf einem Blumenzweig 50038 (geplant ab 01.01.2027, ab 160 EUR):
// von LEGO kurzfristig verschoben, neuer Termin offen (StoneWars, Jay's Brick
// Blog). Wieder aufnehmen, sobald ein Startdatum bekannt ist.
export const GWPS: GwpPromo[] = [
  {
    id: "40776-hot-chocolate-stand",
    setNumber: "40776",
    name: {
      de: "Kakaostand",
      en: "Hot Chocolate Stand",
    },
    condition: {
      de: "Ab 150 EUR Einkaufswert im LEGO Onlineshop",
      en: "From 150 EUR spend at the LEGO online shop",
    },
    shop: "LEGO Shop",
    startDate: "2026-12-26",
    endDate: "2026-12-31",
    valueEUR: 24.99,
    imageUrl: "https://images.brickset.com/sets/images/40776-1.jpg",
    source: "lego.com / Brick-Tracker",
    status: "confirmed",
    note: {
      de: "256 Teile mit 2 Minifiguren. Neuauflage des GWP von November 2025. Einige Berichte nennen noch 170 EUR als Schwelle; laut Aktionsseite und Teilnahmebedingungen von LEGO (Stand 28.12.2026) gelten 150 EUR. Solange Vorrat reicht, ein Set pro Haushalt.",
      en: "256 pieces with 2 minifigures. Return of the November 2025 GWP. Some reports still state a 170 EUR threshold; according to LEGO's promotion page and terms and conditions (as of 28 Dec 2026), 150 EUR applies. While stocks last, one set per household.",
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
      de: "168 Teile, letztes Set der Tierkreiszeichen-Reihe. Zunächst war ein Start im Dezember 2026 angekündigt; laut StoneWars (Update vom 23.12.2026) war das ein Fehler von LEGO, die Aktion läuft erst im Januar. Laut Jay's Brick Blog und Geek-Planet zählen nur Einkäufe aus City, NINJAGO, Creator 3-in-1, Speed Champions, Friends und Frühlingsfest; StoneWars nennt diese Einschränkung bisher nicht.",
      en: "168 pieces, final set in the Chinese Zodiac series. A December 2026 start was announced at first; according to StoneWars (update of 23 Dec 2026) this was an error by LEGO and the promotion only runs in January. According to Jay's Brick Blog and Geek-Planet, only purchases from City, NINJAGO, Creator 3-in-1, Speed Champions, Friends and Spring Festival count; StoneWars does not mention this restriction so far.",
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
      de: "Ab 200 EUR Einkaufswert im LEGO Shop",
      en: "From 200 EUR spend at the LEGO Shop",
    },
    shop: "LEGO Shop",
    startDate: "2027-01-01",
    endDate: "2027-01-10",
    valueEUR: 24.99,
    imageUrl: "https://images.brickset.com/sets/images/50029-1.jpg",
    source: "lego.com / StoneWars / Jay's Brick Blog",
    status: "confirmed",
    note: {
      de: "237 Teile mit 2 Minifiguren. Zunächst nur zum Uhrturm (11391) angekündigt, gilt nun für alle Einkäufe ab 200 EUR. Ausgenommen sind laut StoneWars das Star Wars Filmplakat Eine neue Hoffnung (75467) und der Technic Ferrari F80 (42248). Solange Vorrat reicht, ein Set pro Haushalt.",
      en: "237 pieces with 2 minifigures. First announced only with the Clock Tower (11391), it now applies to all purchases from 200 EUR. According to StoneWars, the Star Wars A New Hope Movie Poster (75467) and the Technic Ferrari F80 (42248) are excluded. While stocks last, one set per household.",
    },
  },
];
