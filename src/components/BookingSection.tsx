"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { useData } from "@/lib/store";
import { money, quote } from "@/lib/pricing";
import { makeCode, requestMessage, waLink } from "@/lib/booking";
import { formatDate } from "@/lib/dates";
import { useMounted } from "@/lib/useMounted";
import type { Request, RoomId } from "@/lib/types";
import { ROOM_PICK, takeRequestedRoom } from "@/cine/ReserveButton";
import { RangeCalendar } from "./RangeCalendar";

type Phase = "idle" | "saving" | "saved";

const SAVING_MS = 560;
const SAVED_MS = 1300;
const NO_BUSY = new Set<string>();

/**
 * Consulta de estadía en 4 pasos (habitación, fechas, huéspedes, datos) con estimado en vivo.
 * Al enviar, abre WhatsApp con el mensaje armado; la posada confirma disponibilidad y precio.
 */
export function BookingSection() {
  const { d, lang } = useLang();
  const data = useData();
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const s = data.settings;

  const [roomId, setRoomId] = useState<RoomId>("doble");
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Request | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [copied, setCopied] = useState(false);
  const timers = useRef<number[]>([]);
  const ticketTitleRef = useRef<HTMLHeadingElement>(null);
  const focusTicket = useRef(false);

  const room = data.rooms.find((r) => r.id === roomId) ?? data.rooms[0];
  const q = checkIn && checkOut ? quote(room, checkIn, checkOut) : null;

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  // Habitación elegida desde una tarjeta ("Consultar esta habitación").
  useEffect(() => {
    const first = takeRequestedRoom();
    if (first) chooseRoom(first);
    const onPick = (e: Event) => {
      takeRequestedRoom();
      chooseRoom((e as CustomEvent<RoomId>).detail);
      setDone(null);
    };
    window.addEventListener(ROOM_PICK, onPick);
    return () => {
      window.removeEventListener(ROOM_PICK, onPick);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!done || !focusTicket.current) return;
    focusTicket.current = false;
    document.getElementById("reservar")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    ticketTitleRef.current?.focus({ preventScroll: true });
  }, [done, reduce]);

  function chooseRoom(id: RoomId) {
    setRoomId(id);
    const r = data.rooms.find((x) => x.id === id);
    if (r) setGuests((g) => Math.min(Math.max(g, 1), r.capacity));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (phase !== "idle") return;
    setError(null);
    if (!checkIn || !checkOut || !q || q.nights < 1) return setError(d.book.errDates);
    if (guests > room.capacity) return setError(d.book.errCapacity(room.capacity));
    if (name.trim().length < 2) return setError(d.book.errName);

    const req: Request = {
      code: makeCode(),
      roomId: room.id,
      checkIn,
      checkOut,
      guests,
      name: name.trim(),
      estimate: q.total,
    };
    // Se abre dentro del gesto del usuario (si no, el navegador lo bloquea).
    window.open(waLink(messageFor(req)), "_blank", "noopener,noreferrer");

    if (reduce) {
      focusTicket.current = true;
      setDone(req);
      return;
    }
    setPhase("saving");
    timers.current.push(window.setTimeout(() => setPhase("saved"), SAVING_MS));
    timers.current.push(
      window.setTimeout(() => {
        focusTicket.current = true;
        setDone(req);
        setPhase("idle");
      }, SAVED_MS),
    );
  }

  function messageFor(req: Request) {
    const base = requestMessage(req, lang);
    const n = notes.trim();
    if (!n) return base;
    const lines = base.split("\n");
    lines.splice(lines.length - 2, 0, `${d.wa.notes}: ${n}`);
    return lines.join("\n");
  }

  function reset() {
    clearTimers();
    setPhase("idle");
    setCopied(false);
    setDone(null);
    setCheckIn(null);
    setCheckOut(null);
  }

  function copyCode(code: string) {
    navigator.clipboard?.writeText(code).then(
      () => {
        setCopied(true);
        timers.current.push(window.setTimeout(() => setCopied(false), 2000));
      },
      () => {},
    );
  }

  const fmt = (iso: string) => formatDate(iso, lang, { weekday: "short", day: "numeric", month: "short" });

  const datesOk = !!q && q.nights >= s.minNights;
  const detailsOk = name.trim().length >= 2;
  const complete = [true, datesOk, datesOk && guests <= room.capacity, detailsOk];
  const firstOpen = complete.findIndex((c) => !c);
  const active = firstOpen === -1 ? 3 : firstOpen;
  const progress = complete.filter(Boolean).length / complete.length;

  function goStep(i: number) {
    document.getElementById(`bstep-${i + 1}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  const [feeHead, ...feeRest] = d.book.noFees.split(": ");
  const doneRoom = done ? data.rooms.find((r) => r.id === done.roomId) ?? room : room;

  return (
    <section className="section band" id="reservar" aria-labelledby="book-title">
      <div className="container">
        <div className="section__head">
          <h2 id="book-title">{d.book.title}</h2>
          <p className="lead">{d.book.lead}</p>
        </div>

        {done ? (
          <div className="ticket">
            <div className="ticket__main">
              <p className="ticket__eyebrow">{d.ticket.eyebrow}</p>
              <p className="ticket__code num">{done.code}</p>
              <p className="ticket__status"><span className="ticket__dot" aria-hidden="true" />{d.ticket.status}</p>
              <dl className="ticket__grid">
                <div><dt>{d.book.room}</dt><dd>{d.rooms.names[doneRoom.id]}</dd></div>
                <div><dt>{d.book.guests}</dt><dd className="num">{done.guests}</dd></div>
                <div><dt>{d.book.checkIn}</dt><dd className="num">{fmt(done.checkIn)}</dd></div>
                <div><dt>{d.book.checkOut}</dt><dd className="num">{fmt(done.checkOut)}</dd></div>
                <div className="ticket__strong"><dt>{d.totalLabel}</dt><dd className="num">{money(done.estimate, lang)}</dd></div>
              </dl>
            </div>
            <div className="ticket__stub">
              <h3 ref={ticketTitleRef} tabIndex={-1} className="ticket__title">{d.book.doneTitle}</h3>
              <p className="ticket__body">{d.book.doneBody(done.code)}</p>
              <div className="ticket__actions">
                <a className="btn btn--block ticket__wa" href={waLink(messageFor(done))} target="_blank" rel="noopener noreferrer">
                  <WaIcon />
                  {d.book.doneWa}
                </a>
                <div className="ticket__links">
                  {typeof navigator !== "undefined" && navigator.clipboard && (
                    <button type="button" className="link ticket__copy" onClick={() => copyCode(done.code)} aria-live="polite">
                      {copied ? d.ticket.copied : d.ticket.copy}
                    </button>
                  )}
                  <button type="button" className="link" onClick={reset}>{d.book.doneAgain}</button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form className="book bk" onSubmit={submit} noValidate>
            <nav className="bsteps" aria-label={d.steps.label}>
              <div className="bsteps__rail" aria-hidden="true">
                <span className="bsteps__fill" style={{ transform: `scaleX(${progress})` }} />
              </div>
              <ol className="bsteps__list">
                {d.steps.names.map((label, i) => (
                  <li key={label} className={`bsteps__item${complete[i] ? " is-done" : ""}${i === active ? " is-current" : ""}`}>
                    <button type="button" className="bsteps__btn" onClick={() => goStep(i)} aria-current={i === active ? "step" : undefined}>
                      <span className="bsteps__num num" aria-hidden="true">
                        {complete[i] && i !== active ? <CheckIcon /> : String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="bsteps__name">
                        <span className="visually-hidden">{d.steps.of(i + 1, 4)}: </span>
                        {label}
                        {complete[i] && <span className="visually-hidden">, {d.steps.done}</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <p className="bsteps__now" aria-hidden="true">
                <span className="num">{d.steps.of(active + 1, 4)}</span> · {d.steps.names[active]}
              </p>
            </nav>

            <div className="book__fields bk__fields">
              {/* 1 · Habitación */}
              <fieldset className="bstep" id="bstep-1">
                <legend className="bstep__head">
                  <span className="bstep__num num" aria-hidden="true">01</span>
                  <span className="bstep__title">{d.steps.names[0]}</span>
                </legend>
                <div className="bstep__body">
                  <fieldset className="field">
                    <legend className="visually-hidden">{d.book.room}</legend>
                    <div className="ccards">
                      {data.rooms.map((r) => {
                        const selected = roomId === r.id;
                        return (
                          <label key={r.id} className={`ccard${selected ? " is-selected" : ""}`}>
                            <input className="ccard__radio" type="radio" name="room" value={r.id} checked={selected} onChange={() => chooseRoom(r.id)} />
                            <span className="ccard__thumb" aria-hidden="true">
                              <Image src={r.photo} alt="" width={96} height={96} sizes="96px" />
                            </span>
                            <span className="ccard__body">
                              <span className="ccard__name">{d.rooms.names[r.id]}</span>
                              <span className="ccard__meta">{d.rooms.capacity(r.capacity)}</span>
                            </span>
                            <span className="ccard__price">
                              <span className="ccard__amount num">{money(r.rate, lang)}</span>
                              <span className="ccard__per">{d.rooms.perNight}</span>
                            </span>
                            <span className="ccard__mark" aria-hidden="true"><CheckIcon /></span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>
              </fieldset>

              {/* 2 · Fechas */}
              <fieldset className="bstep" id="bstep-2">
                <legend className="bstep__head">
                  <span className="bstep__num num" aria-hidden="true">02</span>
                  <span className="bstep__title">{d.steps.names[1]}</span>
                </legend>
                <div className="bstep__body">
                  <div className="bdates" aria-live="polite">
                    <div className={`bdates__tile${checkIn ? " is-set" : ""}${!checkIn ? " is-next" : ""}`}>
                      <span className="bdates__k">{d.book.checkIn}</span>
                      <span className="bdates__v num">{checkIn ? fmt(checkIn) : "—"}</span>
                    </div>
                    <span className="bdates__arrow" aria-hidden="true">
                      <svg width="20" height="12" viewBox="0 0 20 12"><path d="M0 6h18M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
                    </span>
                    <div className={`bdates__tile${checkOut ? " is-set" : ""}${checkIn && !checkOut ? " is-next" : ""}`}>
                      <span className="bdates__k">{d.book.checkOut}</span>
                      <span className="bdates__v num">{checkOut ? fmt(checkOut) : "—"}</span>
                    </div>
                    <p className="bdates__hint">
                      {checkIn && !checkOut ? d.book.pickOut : !checkIn ? d.book.pickIn : q ? d.book.nights(q.nights) : ""}
                    </p>
                  </div>
                  {mounted ? (
                    <RangeCalendar
                      lang={lang}
                      busy={NO_BUSY}
                      checkIn={checkIn}
                      checkOut={checkOut}
                      minNights={s.minNights}
                      onChange={(a, b) => {
                        setCheckIn(a);
                        setCheckOut(b);
                      }}
                    />
                  ) : null}
                </div>
              </fieldset>

              {/* 3 · Huéspedes */}
              <fieldset className="bstep" id="bstep-3">
                <legend className="bstep__head">
                  <span className="bstep__num num" aria-hidden="true">03</span>
                  <span className="bstep__title">{d.steps.names[2]}</span>
                </legend>
                <div className="bstep__body">
                  <div className="bguests">
                    <div className="bguests__text">
                      <span className="field__label" id="guests-label">{d.book.guests}</span>
                      <span className="field__hint">{d.rooms.capacity(room.capacity)}</span>
                    </div>
                    <div className="stepper bk__stepper" role="group" aria-labelledby="guests-label">
                      <button type="button" className="stepper__btn" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guests <= 1} aria-label={d.book.less}>−</button>
                      <output className="stepper__val num" aria-live="polite">
                        <span key={guests} className="bk__tick">{guests}</span>
                      </output>
                      <button type="button" className="stepper__btn" onClick={() => setGuests((g) => Math.min(room.capacity, g + 1))} disabled={guests >= room.capacity} aria-label={d.book.more}>+</button>
                    </div>
                  </div>
                </div>
              </fieldset>

              {/* 4 · Tus datos */}
              <fieldset className="bstep" id="bstep-4">
                <legend className="bstep__head">
                  <span className="bstep__num num" aria-hidden="true">04</span>
                  <span className="bstep__title">{d.steps.names[3]}</span>
                </legend>
                <div className="bstep__body">
                  <div className="field-pair">
                    <label className="field">
                      <span className="field__label">{d.book.name}</span>
                      <input className="input" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                    </label>
                    <label className="field">
                      <span className="field__label">{d.book.notes}</span>
                      <input className="input" type="text" placeholder={d.book.notesPh} value={notes} onChange={(e) => setNotes(e.target.value)} />
                    </label>
                  </div>
                </div>
              </fieldset>
            </div>

            <aside className="sum bsum" aria-labelledby="bsum-title">
              <p className="bsum__eyebrow" id="bsum-title">{d.stay}</p>
              <div className="bsum__cabin">
                <span className="bsum__thumb" aria-hidden="true">
                  <Image key={room.id} src={room.photo} alt="" width={112} height={112} sizes="56px" />
                </span>
                <span className="bsum__who">
                  <span className="bsum__sede">Posada del Barco</span>
                  <span className="bsum__name">{d.rooms.word} {d.rooms.names[room.id]}</span>
                </span>
              </div>
              <p className="bsum__dates num">
                {checkIn ? fmt(checkIn) : d.datesPending}
                {checkIn && <> → {checkOut ? fmt(checkOut) : "…"}</>}
              </p>

              {q ? (
                <>
                  <div className="bsum__total">
                    <span className="bsum__label">{d.totalLabel}</span>
                    <p className="bsum__figure" aria-hidden="true">
                      <span className="bsum__cur">UYU</span>
                      <Tween value={q.total} reduce={!!reduce} locale={lang === "en" ? "en-US" : "es-UY"} />
                    </p>
                  </div>
                  <dl className="sum__rows bsum__rows">
                    <div><dt>{d.book.nightsLabel}</dt><dd className="num">{q.nights}</dd></div>
                    <div><dt>{d.book.rateLabel}</dt><dd className="num">{money(room.rate, lang)}</dd></div>
                  </dl>
                  <p className="bsum__estimate">{d.estimateNote}</p>
                </>
              ) : (
                <p className="sum__empty">{d.book.summaryEmpty}</p>
              )}

              <div className="bsum__fee">
                <span className="bsum__fee-k">{d.direct}</span>
                <p className="bsum__fee-t">
                  {feeRest.length ? (
                    <>
                      <strong className="bsum__fee-h">{feeHead}</strong>: {feeRest.join(": ")}
                    </>
                  ) : (
                    d.book.noFees
                  )}
                </p>
              </div>

              {error && <p className="sum__error bsum__error" role="alert" key={error}>{error}</p>}

              <button
                type="submit"
                className={`btn btn--block bsubmit is-${phase}`}
                aria-disabled={phase !== "idle" || undefined}
                aria-busy={phase === "saving" || undefined}
              >
                <span key={phase} className="bsubmit__label">
                  {phase === "saved" && <CheckIcon />}
                  {phase === "idle" ? (
                    <>
                      <WaIcon />
                      {d.book.submit}
                    </>
                  ) : phase === "saving" ? d.saving : d.saved}
                </span>
                <span className="bsubmit__bar" aria-hidden="true" />
              </button>

              <p className="visually-hidden" aria-live="polite">
                {q ? `${d.totalLabel}: ${money(q.total, lang)}. ` : ""}
                {phase === "saving" ? d.saving : phase === "saved" ? d.saved : ""}
              </p>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}

/** Cifra que se desliza suavemente hasta el nuevo valor (instantánea con movimiento reducido). */
function Tween({ value, reduce, locale }: { value: number; reduce: boolean; locale: string }) {
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);

  useEffect(() => {
    const from = shownRef.current;
    if (from === value) return;
    if (reduce) {
      shownRef.current = value;
      setShown(value);
      return;
    }
    const dur = 620;
    let raf = 0;
    let t0 = 0;
    const tick = (now: number) => {
      if (!t0) t0 = now;
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      const v = Math.round(from + (value - from) * eased);
      shownRef.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduce]);

  return <span className="bsum__amount">{shown.toLocaleString(locale)}</span>;
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="m2.5 7.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function WaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.6 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.7-.4Z"
      />
    </svg>
  );
}
