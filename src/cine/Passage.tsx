"use client";

import Image from "next/image";
import { useLang } from "@/i18n/LangProvider";
import { useData } from "@/lib/store";
import { ReserveButton } from "./ReserveButton";

import desayuno from "../../public/photos/desayuno-terraza.jpg";
import playa from "../../public/photos/playa-del-barco.jpg";
import tasca from "../../public/photos/la-tasca.jpg";

const PHOTOS = [desayuno, playa, tasca];

/** "Un día en la posada": grilla de 3 columnas, fotos en gris que toman color y un sello caligráfico animado. */
export function Passage() {
  const { d: c } = useLang();
  const data = useData();
  const items = c.passage.items(data.settings.checkIn);

  return (
    <section id="un-dia" className="chapter-deep passage" data-chapter="6" aria-labelledby="ch6-title">
      <div className="deep-head">
        <p className="chapter__kicker"><span>{c.passage.n}</span>{c.passage.label}</p>
        <h2 id="ch6-title" className="chapter__title">{c.passage.title}</h2>
      </div>
      <span className="passage-seal" aria-hidden="true">{c.passage.seal}</span>
      <ol className="passage-list">
        {items.map((it, i) => (
          <li key={it.k} className="passage-item" style={{ "--i": i } as React.CSSProperties}>
            <figure className="passage-item__photo">
              <Image src={PHOTOS[i]} alt="" fill sizes="(max-width: 820px) 100vw, 33vw" placeholder="blur" />
            </figure>
            <p className="passage-item__k">{it.k}</p>
            <h3 className="passage-item__t">{it.t}</h3>
            <p className="passage-item__d">{it.d}</p>
          </li>
        ))}
      </ol>
      <div className="passage__cta">
        <ReserveButton>{c.passage.cta}</ReserveButton>
      </div>
    </section>
  );
}
