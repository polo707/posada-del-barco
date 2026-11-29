"use client";

import { Fragment } from "react";
import { useLang } from "@/i18n/LangProvider";
import { useData } from "@/lib/store";
import { money } from "@/lib/pricing";
import { ReserveButton } from "./ReserveButton";

/** Capítulos cinemáticos 0–4: cada uno es alto (scroll) con un marco de texto sticky sobre el escenario. */
export function Chapters() {
  const { lang, d } = useLang();
  const c = d;
  const data = useData();
  const glyphs = Array.from(c.hero.script);

  return (
    <>
      {/* 01 Llegada */}
      <section id="top" className="chapter chapter--hero" data-chapter="0" aria-labelledby="hero-title">
        <div className="copy-frame">
          <div className="copy-frame__inner hero-copy" key={lang}>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-title__line">{c.hero.a}</span>
              <span className="visually-hidden"> {c.hero.script} </span>
              <svg className="calligraphy" viewBox="0 0 650 158" role="presentation" aria-hidden="true">
                <text x="6" y="112" className="calligraphy__text">
                  {glyphs.map((g, i) => (
                    <tspan key={i} style={{ "--glyph": i } as React.CSSProperties}>
                      {g}
                    </tspan>
                  ))}
                </text>
                <path className="calligraphy__swash" d="M318 136 C384 150 450 144 486 126 C514 112 500 98 482 110 C464 123 500 146 552 135 C590 127 618 119 646 117" />
              </svg>
              <span className="hero-title__line hero-title__line--b">{c.hero.b}</span>
            </h1>
            <p className="hero-copy__sub">{c.hero.sub}</p>
            <p className="hero-copy__rating"><span aria-hidden="true">★★★★☆</span> {c.hero.rating}</p>
            <div className="hero-copy__actions">
              <ReserveButton>{c.reserve}</ReserveButton>
              <a href="#ubicacion" className="ghost-link">{c.discover}</a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Ubicación */}
      <section id="ubicacion" className="chapter" data-chapter="1" aria-labelledby="ch1-title">
        <div className="copy-frame">
          <div className="copy-frame__inner">
            <p className="chapter__kicker"><span>{c.ubic.n}</span>{c.ubic.label}</p>
            <h2 id="ch1-title" className="chapter__title">{c.ubic.title}</h2>
            <p className="chapter__body">{c.ubic.body}</p>
            <figure className="altitude">
              <svg viewBox="0 0 430 100" aria-hidden="true">
                <path className="altitude__path" d="M8 88 C72 80 112 92 168 68 C214 48 250 52 290 34 C330 16 370 20 420 12" />
                <circle cx="8" cy="88" r="4.5" />
                <circle cx="168" cy="68" r="3" className="altitude__mid" />
                <circle cx="290" cy="34" r="3" className="altitude__mid" />
                <circle cx="420" cy="12" r="4.5" />
              </svg>
              <figcaption>
                <span>{c.ubic.path[0]}</span>
                <span className="altitude__km">{c.ubic.path[1]}</span>
                <span>{c.ubic.path[2]}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 03 Habitaciones */}
      <section id="habitaciones" className="chapter" data-chapter="2" aria-labelledby="ch2-title">
        <div className="copy-frame">
          <div className="copy-frame__inner">
            <p className="chapter__kicker"><span>{c.roomsCh.n}</span>{c.roomsCh.label}</p>
            <h2 id="ch2-title" className="chapter__title">{c.roomsCh.title}</h2>
            <p className="chapter__body">{c.roomsCh.body}</p>
            <ul className="chapter__list">
              {data.rooms.map((r) => (
                <li key={r.id}>
                  <span className="chapter__list-name">{d.rooms.names[r.id]}</span>
                  <span className="chapter__list-meta">{d.rooms.capacity(r.capacity)}</span>
                  <span className="chapter__list-price">
                    {c.roomsCh.from} {money(r.rate, lang)} <small>{c.roomsCh.night}</small>
                  </span>
                </li>
              ))}
            </ul>
            <a href="#elegi" className="ghost-link">{c.roomsCh.more}</a>
          </div>
        </div>
      </section>

      {/* 04 La casa */}
      <section id="la-casa" className="chapter" data-chapter="3" aria-labelledby="ch3-title">
        <div className="copy-frame">
          <div className="copy-frame__inner">
            <p className="chapter__kicker"><span>{c.casa.n}</span>{c.casa.label}</p>
            <h2 id="ch3-title" className="chapter__title">{c.casa.title}</h2>
            <p className="chapter__body">{c.casa.body}</p>
            <ul className="chapter__tags">
              {c.casa.tags.map((a, i) => (
                <Fragment key={a}>
                  <li style={{ "--i": i } as React.CSSProperties}>{a}</li>
                </Fragment>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 05 Noche */}
      <section id="noche" className="chapter" data-chapter="4" aria-labelledby="ch4-title">
        <div className="copy-frame copy-frame--center">
          <div className="copy-frame__inner">
            <p className="chapter__kicker"><span>{c.night.n}</span>{c.night.label}</p>
            <h2 id="ch4-title" className="chapter__title chapter__title--xl">{c.night.title}</h2>
            <p className="chapter__body">{c.night.body}</p>
            <ReserveButton>{c.reserve}</ReserveButton>
          </div>
        </div>
      </section>
    </>
  );
}
