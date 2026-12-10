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

// Stand: 10.12.2026. Recherchiert via StoneWars, Promobricks, Steine-Kanal,
// Jay's Brick Blog, Toys N Bricks, Brickset und lego.com.
// Entfernt (ausgelaufen): Seeschlange 40912 und Flugzeug 5010053 (bis 12.07.),
// Ditto 40887 und Akte X Scullys Labor 40896 (LEGO Shop 01.-10.08.),
// Type-15 Shuttlepod 40768 (bis 31.08.). Mini-Weihnachtssterne 40903 lief
// nur vom 02.-08.12.2026 und ist daher nicht gelistet. Prosperity Lion 40976
// ist laut Jay's Brick Blog kein GWP, sondern ein Kaufset.
export const GWPS: GwpPromo[] = [
  {
    id: "40904-gingerbread-lantern",
    setNumber: "40904",
    name: {
      de: "Creator Lebkuchen-Weihnachtslaterne",
      en: "Creator Festive Gingerbread Lantern",
    },
    condition: {
      de: "Ab 80 EUR Einkaufswert im LEGO Shop",
      en: "From 80 EUR spend at the LEGO Shop",
    },
    shop: "LEGO Shop",
    startDate: "2026-12-09",
    endDate: "2026-12-16",
    valueEUR: null,
    imageUrl: "https://images.brickset.com/sets/images/40904-1.jpg",
    source: "Jay's Brick Blog / StoneWars / lego.com",
    status: "confirmed",
    note: {
      de: "126 Teile mit Licht-Stein. Letztes GWP des Jahres 2026. Solange Vorrat reicht; parallel läuft der Rabattcode SAVEMORE26 (20 EUR ab 200 EUR, 50 EUR ab 300 EUR).",
      en: "126 pieces with a light brick. Final GWP of 2026. While stocks last; the promo code SAVEMORE26 runs in parallel (20 EUR off from 200 EUR, 50 EUR off from 300 EUR).",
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
      de: "Voraussichtlich beim Kauf des Modular Buildings Uhrturm (11391) im LEGO Shop",
      en: "Expected with purchase of the Clock Tower modular building (11391) at the LEGO Shop",
    },
    shop: "LEGO Shop",
    startDate: "2027-01-01",
    endDate: null,
    valueEUR: null,
    source: "StoneWars (Leak-Bild auf lego.com)",
    status: "rumor",
    note: {
      de: "Unbestätigt: Ein versehentlich auf lego.com veröffentlichtes Bild zeigt einen runden Ticket-Pavillon mit Fahrradständer und 2 Minifiguren. Setnummer, Teilezahl und Bedingung sind noch nicht bekannt; Start wohl mit dem Insiders-Vorverkauf von 11391 am 01.01.2027.",
      en: "Unconfirmed: an image published by mistake on lego.com shows a round ticket pavilion with a bike rack and 2 minifigures. Set number, piece count and condition are not yet known; likely starting with the Insiders pre-sale of 11391 on 1 Jan 2027.",
    },
  },
];
