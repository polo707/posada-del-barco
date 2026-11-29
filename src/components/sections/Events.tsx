"use client";

import Image from "next/image";
import { useLang } from "@/i18n/LangProvider";
import { waLink } from "@/lib/booking";
import { Reveal } from "@/components/motion/Reveal";
import { IconArrow, pad2 } from "./shared";

import fotoEvento from "../../../public/photos/noche-deck-guirnaldas.jpg";

/**
 * Eventos y casamientos: foto de la terraza de noche, dos cifras (sentados / total),
 * los diferenciales numerados y un CTA directo al WhatsApp de eventos.
 */
export function Events() {
  const { d } = useLang();
  const x = d.events;

  return (
    <section className="section section--tint sx-pets" id="eventos" aria-labelledby="ev-title">
      <div className="container sx-pets__grid">
        <div className="sx-pets__head">
          <Reveal>
            <p className="sx-kicker">{x.kicker}</p>
          </Reveal>
          <Reveal>
            <h2 id="ev-title" className="sx-pets__title">{x.title}</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead muted sx-pets__lead">{x.body}</p>
          </Reveal>
        </div>

        <div className="sx-pets__media">
          <Reveal as="figure" variant="mask" className="sx-pets__frame">
            <div className="sx-pets__zoom sx-pets__zoom--wide">
              <Image src={fotoEvento} alt={x.alt} placeholder="blur" fill sizes="(max-width: 60rem) 100vw, 45vw" />
            </div>
          </Reveal>
        </div>

        <div className="sx-pets__body">
          <dl className="sx-pets__figs">
            <Reveal className="sx-pets__fig">
              <dt className="sx-pets__label">
                {x.seatedLabel} <span className="muted">{x.seatedNote}</span>
              </dt>
              <dd className="num sx-pets__value">130</dd>
            </Reveal>
            <Reveal className="sx-pets__fig" delay={100}>
              <dt className="sx-pets__label">
                {x.totalLabel} <span className="muted">{x.totalNote}</span>
              </dt>
              <dd className="num sx-pets__value">300</dd>
            </Reveal>
          </dl>

          <ol className="sx-pets__rules">
            {x.items.map((r, i) => (
              <Reveal as="li" key={i} delay={i * 80} className="sx-pets__rule">
                <span className="num sx-pets__n" aria-hidden="true">{pad2(i + 1)}</span>
                <span>{r}</span>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={200}>
            <a href={waLink(x.waMsg)} className="btn sx-pets__cta" target="_blank" rel="noopener noreferrer">
              {x.cta}
              <IconArrow dir="out" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
