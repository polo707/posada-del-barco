"use client";

import { useLang } from "@/i18n/LangProvider";
import { Reveal } from "@/components/motion/Reveal";
import { IconArrow, pad2 } from "./shared";

const GOOGLE_REVIEWS = "https://www.google.com/search?q=Posada+del+Barco+La+Pedrera+rese%C3%B1as";

/** Opiniones: la nota en grande y los cuatro temas que más se repiten en las reseñas públicas. */
export function Reviews() {
  const { d } = useLang();
  const x = d.reviews;

  return (
    <section className="section sx-rev" id="opiniones" aria-labelledby="rev-title">
      <div className="container sx-rev__grid">
        <div className="sx-rev__score">
          <Reveal>
            <p className="sx-rev__big num">{x.score}</p>
          </Reveal>
          <Reveal delay={80}>
            <p className="sx-rev__stars" aria-hidden="true">★★★★<span>★</span></p>
            <p className="sx-rev__meta">{x.scoreLabel} · {x.count}</p>
          </Reveal>
        </div>

        <div className="sx-rev__body">
          <Reveal>
            <h2 id="rev-title" className="sx-rev__title">{x.title}</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="lead muted sx-rev__lead">{x.lead}</p>
          </Reveal>
          <ol className="sx-rev__list">
            {x.items.map((it, i) => (
              <Reveal as="li" key={it.t} delay={i * 80} className="sx-rev__item">
                <span className="num sx-rev__n" aria-hidden="true">{pad2(i + 1)}</span>
                <span>
                  <span className="sx-rev__t">{it.t}</span>
                  <span className="sx-rev__d">{it.d}</span>
                </span>
              </Reveal>
            ))}
          </ol>
          <div className="sx-rev__foot">
            <p className="sx-rev__note">{x.note}</p>
            <a className="btn sx-rev__cta" href={GOOGLE_REVIEWS} target="_blank" rel="noopener noreferrer">
              {x.cta}
              <span className="visually-hidden"> {d.footer.newTab}</span>
              <IconArrow dir="out" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
