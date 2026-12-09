"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { beforeAfter } from "@/data/content";
import { Check, Close } from "@/components/ui/Icons";
import styles from "./BeforeAfter.module.css";

/** Posición final del deslizador (en %) y desde dónde arranca la historia. */
const REST = 50;
const FULL_BEFORE = 100;
/** Cuánto tarda la historia antes de que el deslizador se abra, en ms. */
const STORY_MS = 4200;
/** Duración del barrido que descubre «Con Kodena», en ms. */
const SWEEP_MS = 1500;

const ease = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * Antes y después (ilustrativo) en un solo celular. Al llegar a la sección se
 * cuenta una historia una sola vez: llegan los mensajes de WhatsApp (el número
 * de sin leer sube a 23), pasan 6 horas, y el deslizador se abre y deja ver la
 * web con el asistente que atiende. Después el visitante puede arrastrarlo.
 * Sin movimiento reducido o sin JavaScript, el celular ya está dividido por la mitad.
 */
export function BeforeAfter() {
  const { before, after } = beforeAfter;
  const [pos, setPos] = useState(REST);
  const [phase, setPhase] = useState<"static" | "armed" | "play">("static");
  const [revealed, setRevealed] = useState(true);
  const touched = useRef(false);
  const stage = useRef<HTMLDivElement>(null);
  const compare = useRef<HTMLDivElement>(null);
  const stageSeen = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Se arma fuera del efecto síncrono: el servidor y el primer pintado ya muestran el celular dividido.
    const frame = requestAnimationFrame(() => {
      setPhase("armed");
      setRevealed(false);
      setPos(FULL_BEFORE);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Cuando la sección llega a la pantalla empieza la historia.
  useEffect(() => {
    const node = stage.current;
    if (phase !== "armed" || !node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        stageSeen.current = true;
        observer.disconnect();
        setPhase("play");
      },
      { threshold: 0.55 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [phase]);

  // Si alguien llega directo a los textos (por un enlace, o saltando), sin haber visto el celular,
  // no se queda esperando una historia: todo aparece ya terminado.
  useEffect(() => {
    const node = compare.current;
    if (phase !== "armed" || !node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || stageSeen.current) return;
        touched.current = true;
        setPos(REST);
        setRevealed(true);
        setPhase("static");
        observer.disconnect();
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [phase]);

  // Tras los mensajes y las «6 horas después», el deslizador se abre hasta el centro.
  useEffect(() => {
    if (phase !== "play") return;
    let frame = 0;
    const timer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        if (touched.current) return;
        const t = Math.min(1, (now - start) / SWEEP_MS);
        setPos(FULL_BEFORE + (REST - FULL_BEFORE) * ease(t));
        if (t < 1) frame = requestAnimationFrame(tick);
        else setRevealed(true);
      };
      frame = requestAnimationFrame(tick);
    }, STORY_MS);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [phase]);

  const { chat } = before;

  return (
    <section id="antes-despues" className="section section-alt" aria-labelledby="antes-title">
      <div className="container">
        <header className="section-head">
          <h2 id="antes-title" className="section-title" data-reveal="mask">
            {beforeAfter.title.before} <span className={styles.highlight}>{beforeAfter.title.highlight}</span>
          </h2>
        </header>

        <div className={styles.compare} ref={compare} data-phase={phase} data-revealed={revealed ? "" : undefined}>
          <span className={styles.leafA} aria-hidden="true" />
          <span className={styles.leafB} aria-hidden="true" />
          <div className={`${styles.col} ${styles.left}`}>
            <div className={styles.text} data-reveal="">
              <span className={`${styles.tag} ${styles.tagBad}`}>{before.tag}</span>
              <h3>{before.title}</h3>
              <ul className={styles.list}>
                {before.items.map((item) => (
                  <li key={item}>
                    <span className={styles.bad}>
                      <Close size={14} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${styles.card} ${styles.clock}`} aria-hidden="true">
              <span className={styles.ring} />
              <div>
                <small>{before.clock.label}</small>
                <b className={styles.hours} style={{ "--target": before.clock.hours } as CSSProperties}>
                  <span>{before.clock.unit}</span>
                </b>
                <em>{before.clock.sub}</em>
              </div>
            </div>
          </div>

          <div
            className={styles.stage}
            ref={stage}
            data-phase={phase}
            style={{ "--pos": `${pos}%` } as CSSProperties}
          >
            <div className={styles.phone}>
              <i className={styles.island} aria-hidden="true" />
              <div className={styles.screen}>
                {/* Con Kodena: queda debajo */}
                <div className={`${styles.layer} ${styles.web}`} aria-hidden="true">
                  <p className={styles.status}>
                    <span>9:41</span>
                    <span className={styles.signal}>
                      <i />
                      <i />
                      <i />
                      <b />
                    </span>
                  </p>
                  <p className={styles.nav}>
                    <b>{after.phone.name}</b>
                    <span>
                      <i />
                      <i />
                      <i />
                    </span>
                  </p>
                  <div className={styles.cover}>
                    <span>{after.phone.cover}</span>
                    <em>{after.phone.cta}</em>
                  </div>
                  <p className={styles.chips}>
                    {after.phone.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </p>
                  <p className={styles.agent}>
                    <b>{after.phone.agent}</b>
                    {after.phone.reply}
                  </p>
                  <p className={`${styles.agent} ${styles.done}`}>
                    <b>
                      <Check size={12} /> {after.phone.doneTitle}
                    </b>
                    {after.phone.done}
                  </p>
                  <span className={`${styles.pill} ${styles.pillGood}`}>{after.tag}</span>
                </div>

                {/* Hoy: encima, recortado por el deslizador */}
                <div className={`${styles.layer} ${styles.layerBefore} ${styles.wa}`} aria-hidden="true">
                  <p className={styles.status}>
                    <span>9:41</span>
                    <span className={styles.signal}>
                      <i />
                      <i />
                      <i />
                      <b />
                    </span>
                  </p>
                  <div className={styles.waHead}>
                    <span className={styles.back}>‹</span>
                    <span className={styles.avatar}>TR</span>
                    <div>
                      <b>{chat.contact}</b>
                      <small>{chat.header}</small>
                    </div>
                    <span className={styles.badge} />
                  </div>
                  <div className={styles.chat}>
                    {chat.messages.map((message, index) => (
                      <p key={message.text} style={{ "--i": index } as CSSProperties}>
                        {message.text}
                        <time>{message.time}</time>
                      </p>
                    ))}
                    <span className={styles.late}>{chat.late}</span>
                  </div>
                  <div className={styles.input}>
                    <span>{chat.input}</span>
                    <i />
                  </div>
                  <span className={`${styles.pill} ${styles.pillBad}`}>{before.tag}</span>
                </div>

                <span className={styles.handle} aria-hidden="true">
                  <span className={styles.knob}>‹ ›</span>
                </span>

                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.5}
                  value={pos}
                  aria-label={beforeAfter.sliderLabel}
                  className={styles.range}
                  onChange={(event) => {
                    touched.current = true;
                    setRevealed(true);
                    setPos(Number(event.target.value));
                  }}
                />
              </div>
            </div>
            <p className={styles.hint}>{beforeAfter.hint}</p>
          </div>

          <div className={`${styles.col} ${styles.right}`}>
            <div className={styles.text} data-reveal="" style={{ "--reveal-delay": "150ms" } as CSSProperties}>
              <span className={`${styles.tag} ${styles.tagGood}`}>{after.tag}</span>
              <h3>{after.title}</h3>
              <ul className={styles.list}>
                {after.items.map((item) => (
                  <li key={item}>
                    <span className={styles.good}>
                      <Check size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${styles.card} ${styles.answered}`} aria-hidden="true">
              <span className={styles.okMark}>
                <Check size={20} />
              </span>
              <div>
                <small>{after.card.label}</small>
                <b>{after.card.title}</b>
                <em>{after.card.sub}</em>
              </div>
            </div>
          </div>
        </div>
        <p className={styles.note}>{beforeAfter.note}</p>
      </div>
    </section>
  );
}
