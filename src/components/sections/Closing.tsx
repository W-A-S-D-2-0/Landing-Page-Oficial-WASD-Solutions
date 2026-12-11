"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { faq } from "@/data/faq";
import { faqSection } from "@/data/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { Check, WhatsAppIcon } from "@/components/ui/Icons";
import { LogoMark } from "@/components/ui/Logo";
import styles from "./Closing.module.css";

/** Cuánto «escribe» Kodena antes de responder, en ms. */
const TYPING_MS = 750;

type Marker = { top: number; height: number };

/** Posición de la pregunta dentro de la lista (medida con rectángulos: no depende de qué elemento sea su offsetParent). */
const measure = (button: HTMLElement): Marker => {
  const list = button.closest("ul")?.getBoundingClientRect();
  const box = button.getBoundingClientRect();
  return { top: box.top - (list?.top ?? 0), height: box.height };
};

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Preguntas frecuentes como un chat: al tocar una pregunta se marca en la
 * lista, aparece como mensaje y Kodena la responde. Las resueltas quedan con
 * un check y un contador. Sin JavaScript, cada respuesta se ve bajo su pregunta.
 */
export function Faq() {
  const { chat, progress } = faqSection;
  const [asked, setAsked] = useState<number[]>([]);
  const [answered, setAnswered] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [flash, setFlash] = useState<number | null>(null);
  const [marker, setMarker] = useState<Marker | null>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const log = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  // El marcador sigue a la pregunta activa si cambia el ancho de la pantalla.
  useEffect(() => {
    if (active === null) return;
    const onResize = () => {
      const node = buttons.current[active];
      if (node) setMarker(measure(node));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  // Lleva el chat al último mensaje (solo dentro de la ventanita, sin mover la página).
  useEffect(() => {
    const node = log.current;
    if (!node) return;
    const target = flash === null ? null : node.querySelector<HTMLElement>(`[data-pair="${flash}"]`);
    const top = target ? target.offsetTop - 12 : node.scrollHeight;
    node.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [asked, answered, flash]);

  const ask = (index: number, button: HTMLButtonElement) => {
    setActive(index);
    setMarker(measure(button));
    if (asked.includes(index)) {
      setFlash(index);
      timers.current.push(window.setTimeout(() => setFlash(null), 900));
      return;
    }
    setFlash(null);
    setAsked((list) => [...list, index]);
    const reply = () => setAnswered((list) => [...list, index]);
    if (prefersReducedMotion()) reply();
    else timers.current.push(window.setTimeout(reply, TYPING_MS));
  };

  const typing = asked.some((index) => !answered.includes(index));
  const allDone = answered.length === faq.length;

  return (
    <section id="preguntas" className="section section-alt" aria-labelledby="preguntas-title">
      <div className={`container ${styles.faqGrid}`}>
        <header className={`section-head ${styles.head}`}>
          <h2 id="preguntas-title" className="section-title" data-reveal="mask">
            {faqSection.title}
          </h2>
          <p className={styles.more} data-reveal="">
            {faqSection.more}{" "}
            <a href={whatsappUrl({ type: "general" })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="faq">
              {faqSection.moreCta}
            </a>
          </p>
        </header>

        <div className={styles.side}>
          <div className={styles.progress} aria-live="polite">
            <span>
              {progress.label} <strong>{answered.length}</strong> {progress.of} {faq.length}
            </span>
            <span className={styles.dots} aria-hidden="true">
              {faq.map((item, i) => (
                <i key={item.question} data-on={answered.includes(i) ? "" : undefined} />
              ))}
            </span>
          </div>

          <ul className={styles.list} aria-label={faqSection.listLabel}>
            {marker && <span className={styles.marker} style={{ "--mark-top": `${marker.top}px`, "--mark-h": `${marker.height}px` } as CSSProperties} aria-hidden="true" />}
            {faq.map((item, i) => {
              const done = answered.includes(i);
              return (
                <li key={item.question} data-reveal="" style={{ "--reveal-delay": `${i * 60}ms` } as CSSProperties}>
                  <button
                    ref={(node) => {
                      buttons.current[i] = node;
                    }}
                    type="button"
                    className={styles.question}
                    aria-pressed={active === i}
                    data-active={active === i ? "" : undefined}
                    onClick={(event) => ask(i, event.currentTarget)}
                  >
                    <span className={styles.num} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.qText}>{item.question}</span>
                    <span className={styles.state} data-done={done ? "" : undefined} aria-hidden="true">
                      <Check size={14} />
                    </span>
                  </button>
                  {/* Sin JavaScript, la respuesta se lee aquí mismo */}
                  <p className={styles.inline}>{item.answer}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={styles.chat}>
          <div className={styles.chatHead}>
            <span className={styles.avatar}>
              <LogoMark size={26} />
            </span>
            <span>
              <strong>{chat.name}</strong>
              <small data-typing={typing ? "" : undefined}>{typing ? chat.typing : chat.status}</small>
            </span>
          </div>

          <div ref={log} className={styles.log} role="log" aria-live="polite">
            <p className={`${styles.bubble} ${styles.them}`}>{chat.greeting}</p>
            {asked.map((index) => (
              <div key={index} className={styles.pair} data-pair={index} data-flash={flash === index ? "" : undefined}>
                <p className={`${styles.bubble} ${styles.me}`}>
                  {faq[index].question}
                  <span className={styles.ticks} data-read={answered.includes(index) ? "" : undefined} aria-hidden="true">
                    <Check size={12} />
                    <Check size={12} />
                  </span>
                </p>
                {answered.includes(index) ? (
                  <p className={`${styles.bubble} ${styles.them}`}>{faq[index].answer}</p>
                ) : (
                  <p className={`${styles.bubble} ${styles.them} ${styles.typing}`} aria-label={chat.typing}>
                    <i />
                    <i />
                    <i />
                  </p>
                )}
              </div>
            ))}
            {allDone && (
              <div className={`${styles.bubble} ${styles.them} ${styles.doneBubble}`}>
                <p>{chat.done}</p>
                <a href={whatsappUrl({ type: "general" })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="faq-chat">
                  <WhatsAppIcon size={18} />
                  {chat.doneCta}
                </a>
              </div>
            )}
          </div>

          <div className={styles.composer} aria-hidden="true">
            <span>{chat.hint}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
