"use client";

import { useLang } from "@/i18n/LangProvider";
import { EMAIL, FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_TEL } from "@/config/site";
import { waLink } from "@/lib/booking";
import { Reveal } from "@/components/motion/Reveal";
import { IconArrow, IconInstagram, IconWhatsApp } from "./shared";

/** Footer: frase de la casa, dirección, contacto, índice y la marca en grande. */
export function Footer() {
  const { d } = useLang();
  const x = d.footer;
  const links = [
    { href: "#ubicacion", label: d.nav.location },
    { href: "#elegi", label: d.nav.rooms },
    { href: "#galeria", label: d.nav.gallery },
    { href: "#eventos", label: d.nav.events },
    { href: "#preguntas", label: d.nav.faq },
    { href: "#reservar", label: d.nav.book },
  ];

  return (
    <footer className="sx-ft">
      <div className="container">
        <div className="sx-ft__top">
          <Reveal className="sx-ft__lead">
            <p className="sx-ft__line">{x.line}</p>
          </Reveal>

          <div className="sx-ft__cols">
            <div className="sx-ft__col">
              <h2 className="sx-ft__h">Posada del Barco</h2>
              <ul className="sx-ft__list">
                <li>
                  <span className="sx-ft__name">{x.address}</span>
                </li>
                <li>
                  <a className="sx-ft__a" href={`tel:${PHONE_TEL}`}>{x.phone}</a>
                </li>
                <li>
                  <a className="sx-ft__a" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </li>
              </ul>
            </div>

            <div className="sx-ft__col">
              <h2 className="sx-ft__h">{x.contact}</h2>
              <ul className="sx-ft__list">
                <li>
                  <a className="sx-ft__a sx-ft__social" href={waLink(d.wa.hello)} target="_blank" rel="noopener noreferrer">
                    <IconWhatsApp />
                    <span>{x.whatsapp}</span>
                    <span className="visually-hidden"> {x.newTab}</span>
                  </a>
                </li>
                <li>
                  <a className="sx-ft__a sx-ft__social" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                    <IconInstagram />
                    <span>@{INSTAGRAM_HANDLE}</span>
                    <span className="visually-hidden"> {x.newTab}</span>
                  </a>
                </li>
                <li>
                  <a className="sx-ft__a" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                    Facebook
                    <span className="visually-hidden"> {x.newTab}</span>
                  </a>
                </li>
              </ul>
            </div>

            <nav className="sx-ft__col" aria-labelledby="ft-explore">
              <h2 id="ft-explore" className="sx-ft__h">{x.explore}</h2>
              <ul className="sx-ft__list sx-ft__list--tight">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="sx-ft__a">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <Reveal variant="mask" className="sx-ft__markwrap">
          <p className="sx-ft__mark sx-ft__mark--long" aria-hidden="true">
            del Barco
          </p>
        </Reveal>

        <div className="sx-ft__bottom">
          <p className="sx-ft__rights">© {new Date().getFullYear()} {x.rights}</p>
          <a href="#top" className="sx-ft__a sx-ft__top-link">
            {x.top}
            <IconArrow dir="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
