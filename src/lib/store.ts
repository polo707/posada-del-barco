import type { Room, Settings } from "./types";

/**
 * Datos de la posada. Las tarifas son de referencia (publicadas por la posada, desayuno incluido)
 * y se confirman siempre por WhatsApp: editarlas acá si cambian.
 */
export const ROOMS: Room[] = [
  { id: "doble", capacity: 2, rate: 80, photo: "/photos/habitacion-ventanal.jpg" },
  { id: "triple", capacity: 3, rate: 110, photo: "/photos/habitacion-camas.jpg" },
  { id: "cuadruple", capacity: 4, rate: 130, photo: "/photos/fachada-porches.jpg" },
];

export const SETTINGS: Settings = {
  checkIn: "13:00",
  checkInUntil: "23:00",
  checkOut: "11:00",
  minNights: 1,
};

const DATA = { rooms: ROOMS, settings: SETTINGS };

/** Mantiene la forma del hook original: los componentes leen habitaciones y ajustes de acá. */
export function useData() {
  return DATA;
}
