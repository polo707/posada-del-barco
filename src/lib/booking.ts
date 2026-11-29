import { WHATSAPP_NUMBER } from "@/config/site";
import { formatDate } from "./dates";
import { money } from "./pricing";
import { t } from "@/i18n/dict";
import type { Lang, Request } from "./types";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeCode(): string {
  let s = "";
  for (let i = 0; i < 4; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return `PDB-${s}`;
}

export function waLink(text: string, phone: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function requestMessage(r: Request, lang: Lang): string {
  const d = (iso: string) => formatDate(iso, lang, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const D = t(lang);
  const L = D.wa;
  return [
    L.intro,
    `${L.code}: ${r.code}`,
    `${L.name}: ${r.name}`,
    `${L.room}: ${D.rooms.names[r.roomId]}`,
    `${L.dates}: ${d(r.checkIn)} → ${d(r.checkOut)}`,
    `${L.guests}: ${r.guests}`,
    `${L.estimate}: ${money(r.estimate, lang)}`,
    "",
    L.outro,
  ].join("\n");
}
