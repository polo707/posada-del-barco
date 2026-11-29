"use client";

import Image from "next/image";
import { useLang } from "@/i18n/LangProvider";
import logo from "../../public/logo.png";
import { LANGS } from "@/i18n/dict";
import { SmoothScroll, scrollToHash } from "@/components/motion/SmoothScroll";
import { useCine } from "./scroll";
import { ReserveButton } from "./ReserveButton";

export const CHAPTER_IDS = ["top", "ubicacion", "habitaciones", "la-casa", "noche", "elegi", "un-dia", "la-posada", "galeria", "eventos", "opiniones", "como-llegar"];

export function SiteHeader() {
  const { lang, setLang, d } = useLang();
  const { active, scrolled, tone } = useCine();

  return (
    <>
      <SmoothScroll />
      <header className={`site-header${scrolled ? " is-scrolled" : ""} site-header--${tone}`}>
        <a href="#top" className="site-header__mark" aria-label="Posada del Barco">
          <Image src={logo} alt="" width={44} height={44} className="site-header__logo" priority />
          <span className="site-header__name"><span className="site-header__name-a">Posada </span>del Barco</span>
          <span className="site-header__place">La Pedrera</span>
        </a>
        <nav className="site-header__nav" aria-label={d.nav.menu}>
          <a href="#ubicacion">{d.nav.location}</a>
          <a href="#elegi">{d.nav.rooms}</a>
          <a href="#galeria">{d.nav.gallery}</a>
          <a href="#eventos">{d.nav.events}</a>
          <a href="#opiniones">{d.nav.reviews}</a>
          <a href="#como-llegar">{d.nav.arrive}</a>
        </nav>
        <div className="site-header__end">
          <div className="site-header__lang" role="group" aria-label={d.nav.lang}>
            {LANGS.map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} lang={l}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <ReserveButton tone={tone === "light" ? "dark" : "light"} className="reserve-button--sm">
            {d.nav.book}
          </ReserveButton>
        </div>
      </header>

      <nav className={`chapter-rail chapter-rail--${tone}`} aria-label={d.nav.menu}>
        <ol>
          {d.rail.map((label, i) => (
            <li key={label}>
              <a
                href={`#${CHAPTER_IDS[i]}`}
                aria-current={active === i ? "true" : undefined}
                onClick={(e) => {
                  if (scrollToHash(`#${CHAPTER_IDS[i]}`)) e.preventDefault();
                }}
              >
                <span className="chapter-rail__label">{label}</span>
                <span className="chapter-rail__dot" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={`scroll-cue${scrolled ? " is-hidden" : ""}`} aria-hidden="true">
        <span>{d.cue}</span>
        <i />
      </div>
    </>
  );
}
