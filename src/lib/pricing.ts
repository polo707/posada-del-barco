import { diffNights } from "./dates";
import type { Lang, Room } from "./types";

export type Quote = { nights: number; total: number };

/** Estimado con la tarifa de referencia. El precio final lo confirma la posada. */
export function quote(room: Room, checkIn: string, checkOut: string): Quote {
  const nights = diffNights(checkIn, checkOut);
  return { nights, total: nights * room.rate };
}

/** Precio en pesos uruguayos con el separador de miles de cada idioma (UYU 6.116 / UYU 6,116). */
export const money = (n: number, lang: Lang = "es") => `UYU ${n.toLocaleString(lang === "en" ? "en-US" : "es-UY")}`;
