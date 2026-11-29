"use client";

import { useLang } from "@/i18n/LangProvider";
import { waLink } from "@/lib/booking";
import { useCine } from "./scroll";

/** Botón flotante de WhatsApp: aparece después del hero, siempre a un toque de la posada. */
export function WhatsAppFloat() {
  const { d } = useLang();
  const { scrolled } = useCine();
  return (
    <a
      className={`wa-float${scrolled ? " is-on" : ""}`}
      href={waLink(d.wa.hello)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={d.float.label}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.6 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.7-.4Z"
        />
      </svg>
      <span className="wa-float__label">{d.float.label}</span>
    </a>
  );
}
