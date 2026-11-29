import { diffNights } from "./dates";
import type { Room } from "./types";

export type Quote = { nights: number; total: number };

/** Estimado con la tarifa de referencia. El precio final lo confirma la posada. */
export function quote(room: Room, checkIn: string, checkOut: string): Quote {
  const nights = diffNights(checkIn, checkOut);
  return { nights, total: nights * room.rate };
}

export const money = (n: number) => `USD ${n.toLocaleString("en-US")}`;
