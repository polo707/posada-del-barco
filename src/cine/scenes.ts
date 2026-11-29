import type { StaticImageData } from "next/image";
import hero from "../../public/photos/hero-deck-mar.jpg";
import playa from "../../public/photos/vista-playa-palmeras.jpg";
import mar from "../../public/photos/vista-mar-nubes.jpg";
import deck from "../../public/photos/deck-aereo.jpg";
import noche from "../../public/photos/noche-estrellas-guirnaldas.jpg";

export type Scene = {
  img: StaticImageData;
  /** object-position en escritorio / ≤820px / ≤480px */
  pos: [string, string, string];
  /** capa de profundidad (misma foto con máscara) */
  depth: boolean;
  /** opacidad del lavado de color marino */
  wash: number;
};

/** Una escena del escenario fijo por capítulo cinemático (0–4). Los capítulos 5+ usan el lavado marino. */
export const SCENES: Scene[] = [
  { img: hero, pos: ["50% 58%", "50% 55%", "50% 52%"], depth: true, wash: 0.04 },
  { img: playa, pos: ["50% 62%", "58% 60%", "62% 60%"], depth: true, wash: 0.1 },
  { img: mar, pos: ["50% 62%", "50% 60%", "55% 60%"], depth: false, wash: 0.1 },
  { img: deck, pos: ["50% 55%", "50% 55%", "45% 55%"], depth: true, wash: 0.12 },
  { img: noche, pos: ["50% 45%", "40% 50%", "35% 50%"], depth: true, wash: 0.1 },
];

/** Opacidad del lavado marino para los capítulos de galería y "un día". */
export const DEEP_WASH = 0.9;
export const CINE_CHAPTERS = 9; // 0..8 sobre el escenario; 9+ son secciones de papel
