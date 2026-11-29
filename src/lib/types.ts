export type Lang = "es" | "en" | "pt";

export type RoomId = "doble" | "triple" | "cuadruple";

export type Room = {
  id: RoomId;
  /** Huéspedes máximos */
  capacity: number;
  /** Tarifa de referencia por noche con desayuno (USD) */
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
