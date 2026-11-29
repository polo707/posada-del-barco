import { Events, Reviews, Location, Footer } from "@/components/Sections";
import { Loader } from "@/cine/Loader";
import { Stage } from "@/cine/Stage";
import { SiteHeader } from "@/cine/SiteHeader";
import { Chapters } from "@/cine/Chapters";
import { Chronicle } from "@/cine/Chronicle";
import { Passage } from "@/cine/Passage";
import { Gallery } from "@/cine/Gallery";
import { Space } from "@/cine/Space";
import { BookingPanel } from "@/cine/BookingPanel";
import { WhatsAppFloat } from "@/cine/WhatsAppFloat";
import { SITE_URL, GEO, EMAIL, INSTAGRAM_URL, FACEBOOK_URL } from "@/config/site";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Posada del Barco",
  description: "Posada frente al mar con 19 habitaciones, restaurante, bar La Tasca y espacio para eventos, a una cuadra de Playa del Barco en La Pedrera, Rocha.",
  url: SITE_URL,
  image: `${SITE_URL}/og.jpg`,
  logo: `${SITE_URL}/logo.png`,
  telephone: "+598 4479 2028",
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Pirincho y Santa Teresa",
    addressLocality: "La Pedrera",
    addressRegion: "Rocha",
    postalCode: "27400",
    addressCountry: "UY",
  },
  geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng },
  checkinTime: "13:00",
  checkoutTime: "11:00",
  numberOfRooms: 19,
  petsAllowed: false,
  priceRange: "UYU 6.116 – 8.970",
  amenityFeature: ["Wi-Fi gratis", "Estacionamiento gratis", "Restaurante", "Bar", "Recepción 24 horas", "Aire acondicionado"].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <Loader />
      <Stage />
      <SiteHeader />
      <main className="cine-main">
        <Chapters />
        <Chronicle />
        <Passage />
        <Space />
        <Gallery />
        <div className="paper">
          <div data-chapter="9" data-tone="light"><Events /></div>
          <div data-chapter="10" data-tone="light"><Reviews /></div>
          <div data-chapter="11" data-tone="light"><Location /></div>
        </div>
      </main>
      <div data-tone="light" className="paper paper--footer"><Footer /></div>
      <BookingPanel />
      <WhatsAppFloat />
    </>
  );
}
