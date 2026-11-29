import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/booking.css";
import "./styles/theme.css";
import "./styles/cine.css";
import "./styles/posada.css";
import { LangProvider } from "@/i18n/LangProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://posadadelbarco-lapedrera.vercel.app"),
  title: "Posada del Barco · Hotel frente al mar en La Pedrera, Rocha",
  description:
    "19 habitaciones a una cuadra de Playa del Barco, en La Pedrera, Rocha, Uruguay. Desayuno casero frente al mar, restaurante, bar La Tasca y eventos. Reservá directo por WhatsApp, sin comisiones.",
  keywords: ["Posada del Barco", "hotel La Pedrera", "posada La Pedrera", "Rocha Uruguay", "Playa del Barco", "casamientos en Rocha", "hotel frente al mar"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Posada del Barco · La Pedrera, Rocha",
    description: "Despertá frente al mar, a una cuadra de Playa del Barco. Desayuno casero, restaurante y bar La Tasca. Reservá directo.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Vista al mar desde Posada del Barco, La Pedrera" }],
    locale: "es_UY",
    type: "website",
    siteName: "Posada del Barco",
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

const F = (family: string, file: string, weight: number, style = "normal") =>
  `@font-face{font-family:"${family}";src:url(/fonts/${file}.woff2) format("woff2");font-weight:${weight};font-style:${style};font-display:swap}`;
/** Fuentes propias con rutas absolutas (compatibles con el CSS en línea). */
const FONT_CSS = [
  F("Manrope", "manrope-latin-400-normal", 400),
  F("Manrope", "manrope-latin-500-normal", 500),
  F("Manrope", "manrope-latin-600-normal", 600),
  F("Newsreader", "newsreader-latin-300-normal", 300),
  F("Newsreader", "newsreader-latin-400-normal", 400),
  F("Newsreader", "newsreader-latin-400-italic", 400, "italic"),
  F("WindSong", "windsong-latin-400-normal", 400),
].join("");

/** Clase "js" + alto de pantalla fijo en px (--vh), recalculado solo si cambia el ancho (rotación). */
const VH_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');var w=innerWidth;function set(){d.style.setProperty('--vh',(innerHeight/100)+'px')}set();addEventListener('resize',function(){if(Math.abs(innerWidth-w)>40){w=innerWidth;set()}});addEventListener('orientationchange',function(){setTimeout(function(){w=innerWidth;set()},300)})})();`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e1b2a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: VH_SCRIPT }} />
        <link rel="preload" href="/fonts/manrope-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/newsreader-latin-300-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
