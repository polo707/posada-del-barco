export type Lang = "es" | "en" | "pt";

export type RoomId = "doble" | "triple" | "apto";

export type Room = {
  id: RoomId;
  /** Huéspedes máximos */
  capacity: number;
  /** Tarifa de venta directa por noche, sin comidas (UYU) */
  rate: number;
  /** Foto (ruta pública) */
  photo: string;
};

export type Settings = {
  checkIn: string;
  checkInUntil: string;
  checkOut: string;
  minNights: number;
};

export type Request = {
  code: string;
  roomId: RoomId;
  /** ISO YYYY-MM-DD */
  checkIn: string;
  checkOut: string;
  guests: number;
  name: string;
  estimate: number;
};
