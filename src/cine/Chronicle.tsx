"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { useData } from "@/lib/store";
import type { RoomId } from "@/lib/types";
import { openBooking } from "./ReserveButton";

import panoramica from "../../public/photos/vista-panoramica.jpg";
import ventanal from "../../public/photos/habitacion-ventanal.jpg";
import livingMar from "../../public/photos/living-deck-mar.jpg";
import camas from "../../public/photos/habitacion-camas.jpg";
import playa from "../../public/photos/playa-del-barco.jpg";
import porches from "../../public/photos/fachada-porches.jpg";

/** Frente: el entorno; dorso: la habitación. */
const PAIRS: Record<RoomId, [StaticImageData, StaticImageData]> = {
  doble: [panoramica, ventanal],
  triple: [livingMar, camas],
  cuadruple: [playa, porches],
};

/** "Elegí tu habitación": columnas que se expanden al hover y tarjetas que giran (3D) para ver la habitación. */
export function Chronicle() {
  const { d } = useLang();
  const c = d;
  const data = useData();
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  return (
    <section id="elegi" className="chapter-deep chronicle" data-chapter="5" aria-labelledby="ch5-title">
      <svg className="gallery-mist gallery-mist--left" viewBox="0 0 600 400" aria-hidden="true" preserveAspectRatio="none">
        <path d="M0 260 C80 200 160 230 220 190 C300 140 380 180 450 150 C520 120 560 150 600 140 L600 400 L0 400 Z" />
        <path d="M0 320 C120 270 200 300 300 260 C400 220 500 260 600 230 L600 400 L0 400 Z" opacity=".6" />
      </svg>
      <svg className="gallery-mist gallery-mist--right" viewBox="0 0 600 400" aria-hidden="true" preserveAspectRatio="none">
        <path d="M0 150 C60 160 120 120 200 150 C280 180 360 130 440 180 C520 220 560 200 600 250 L600 400 L0 400 Z" />
        <path d="M0 230 C100 260 200 220 300 260 C400 300 480 270 600 320 L600 400 L0 400 Z" opacity=".6" />
      </svg>

      <div className="deep-head">
        <p className="chapter__kicker"><span>{c.chronicle.n}</span>{c.chronicle.label}</p>
        <h2 id="ch5-title" className="chapter__title">{c.chronicle.title}</h2>
        <p className="chapter__body">{c.chronicle.hint}</p>
      </div>

      <div className="gallery-track gallery-track--rooms" role="list">
        {data.rooms.map((r, i) => {
          const [front, back] = PAIRS[r.id];
          const isFlipped = !!flipped[r.id];
          const name = `${d.rooms.word} ${d.rooms.names[r.id]}`;
          return (
            <div key={r.id} className={`gallery-item${isFlipped ? " is-flipped" : ""}`} role="listitem" style={{ "--i": i } as React.CSSProperties}>
              <div className="gallery-card">
                <div className="gallery-face gallery-face--front" aria-hidden={isFlipped}>
                  <Image src={front} alt="" fill sizes="(max-width: 820px) 80vw, 40vw" placeholder="blur" />
                  <div className="gallery-face__shade" />
                  <div className="gallery-face__copy">
                    <span className="gallery-face__n">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="gallery-face__name">{d.rooms.names[r.id]}</h3>
                    <p className="gallery-face__meta">
                      {c.chronicle.guests(r.capacity)} · {c.chronicle.rate.toLowerCase()} USD {r.rate} {c.roomsCh.night}
                    </p>
                  </div>
                </div>
                <div className="gallery-face gallery-face--back" aria-hidden={!isFlipped}>
                  <Image src={back} alt={name} fill sizes="(max-width: 820px) 80vw, 40vw" placeholder="blur" />
                  <div className="gallery-face__shade gallery-face__shade--strong" />
                  <div className="gallery-face__copy">
                    <h3 className="gallery-face__name">{d.rooms.names[r.id]}</h3>
                    <dl className="gallery-face__specs">
                      <div><dt>{c.chronicle.type}</dt><dd>{d.rooms.beds[r.id]}</dd></div>
                      <div><dt>{c.chronicle.guestsLabel}</dt><dd>{c.chronicle.guests(r.capacity)}</dd></div>
                      <div><dt>{c.chronicle.rate}</dt><dd>USD {r.rate} {c.roomsCh.night}</dd></div>
                      <div><dt>{c.chronicle.breakfast}</dt><dd>{c.chronicle.included}</dd></div>
                    </dl>
                    <button type="button" className="gallery-face__book" onClick={() => openBooking(r.id)} tabIndex={isFlipped ? 0 : -1}>
                      {c.chronicle.book}
                    </button>
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="gallery-flip"
                aria-pressed={isFlipped}
                onClick={() => setFlipped((f) => ({ ...f, [r.id]: !f[r.id] }))}
              >
                <span>{isFlipped ? c.chronicle.flipBack : c.chronicle.flipFront}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7a5 5 0 0 1 9-3M12 7a5 5 0 0 1-9 3M11 1v3H8M3 13v-3h3" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
