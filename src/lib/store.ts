import type { Room, Settings } from "./types";

/**
 * Datos de la posada, tomados del motor de reservas de la posada ("venta directa"):
 * tarifa por noche en pesos uruguayos, sin comidas, con cancelación gratuita y pago en el alojamiento.
 * Varían según la fecha: editarlas acá si cambian.
 */
export const ROOMS: Room[] = [
  { id: "doble", capacity: 2, rate: 6116, photo: "/photos/habitacion-ventanal.jpg" },
  { id: "triple", capacity: 3, rate: 7339, photo: "/photos/habitacion-camas.jpg" },
  { id: "apto", capacity: 4, rate: 8970, photo: "/photos/habitacion-camas.jpg" },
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
