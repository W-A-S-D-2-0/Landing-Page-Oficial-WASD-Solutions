"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { about, aboutHow, howItWorks } from "@/data/content";
import { ArrowRight, LineIcon } from "@/components/ui/Icons";
import aboutStyles from "./About.module.css";
import styles from "./AboutHow.module.css";

/** Altura de los nudos de cada hilo: uno, dos y tres. */
const KNOTS = [[34], [24, 41], [16, 31, 45]];
/** Cuándo cae cada hilo después de que la foto se ve, en milisegundos. */
const threadDelay = (index: number) => ({ "--d": `${900 + index * 300}ms` }) as CSSProperties;
/** Espera antes del primer paso y entre pasos al abrir «Cómo trabajamos», en ms. */
const FIRST_STEP_MS = 700;
const STEP_MS = 1100;

const TABS = [about.eyebrow, howItWorks.title];
const STEP_COUNT = howItWorks.steps.length;

type Pill = { x: number; width: number };

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Quiénes somos y Cómo trabajamos en un solo bloque con dos caras. La foto del
 * equipo se queda fija a la derecha; a la izquierda cambia el contenido con
 * una transición. Al abrir «Cómo trabajamos» los pasos se encienden uno tras
 * otro, una sola vez, y después se puede tocar cualquiera. Sin JavaScript se
 * ven las dos caras una debajo de la otra.
 */
export function AboutHow() {
  const [face, setFace] = useState(0);
  const [step, setStep] = useState(0);
  const [pill, setPill] = useState<Pill | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const tabButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const faceRef = useRef(0);
  const timers = useRef<number[]>([]);
  const played = useRef(false);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const measure = (index: number): Pill | null => {
    const wrap = tabs.current;
    const button = tabButtons.current[index];
    if (!wrap || !button) return null;
    const box = button.getBoundingClientRect();
    return { x: box.left - wrap.getBoundingClientRect().left, width: box.width };
  };

  // El indicador de la pestaña se mide al cargar y si cambia el ancho.
  useEffect(() => {
    const wrap = tabs.current;
    if (!wrap) return;
    const observer = new ResizeObserver(() => setPill(measure(faceRef.current)));
    observer.observe(wrap);
    return () => {
      observer.disconnect();
      clearTimers();
    };
  }, []);

  const playSteps = () => {
    if (played.current || prefersReducedMotion()) return;
    played.current = true;
    setStep(0);
    for (let next = 1; next < STEP_COUNT; next += 1) {
      timers.current.push(window.setTimeout(() => setStep(next), FIRST_STEP_MS + (next - 1) * STEP_MS + STEP_MS / 2));
    }
  };

  const select = (index: number) => {
    if (index === faceRef.current) return;
    faceRef.current = index;
    setFace(index);
    setPill(measure(index));
    if (index === 1) playSteps();
  };

  const pickStep = (index: number) => {
    clearTimers();
    played.current = true;
    setStep(index);
  };

  const onTabKey = (event: KeyboardEvent, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
    select(next);
    tabButtons.current[next]?.focus();
  };

  const state = (index: number) => (face === index ? "in" : index < face ? "left" : "right");

  return (
    <section id="nosotros" className="section section-alt" aria-labelledby="nosotros-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.left}>
          <div ref={tabs} className={styles.tabs} role="tablist" aria-label={aboutHow.tabsLabel} data-reveal="">
            {pill && <span className={styles.pill} style={{ "--x": `${pill.x}px`, "--w": `${pill.width}px` } as CSSProperties} aria-hidden="true" />}
            {TABS.map((label, i) => (
              <button
                key={label}
                ref={(node) => {
                  tabButtons.current[i] = node;
                }}
                id={`about-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={face === i}
                aria-controls={`about-face-${i}`}
                tabIndex={face === i ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(event) => onTabKey(event, i)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className={styles.stage}>
            {/* Cara 1: quiénes somos */}
            <div id="about-face-0" role="tabpanel" aria-labelledby="about-tab-0" className={styles.face} data-state={state(0)} inert={face !== 0}>
              <div className="section-head">
                <h2 id="nosotros-title" className={`section-title ${styles.rise}`} style={{ "--i": 0 } as CSSProperties}>
                  {about.title}
                </h2>
                <p className={`${aboutStyles.text} ${styles.rise}`} style={{ "--i": 1 } as CSSProperties}>
                  {about.text}
                </p>
              </div>
              <button type="button" className={`btn btn-outline ${styles.next} ${styles.rise}`} style={{ "--i": 2 } as CSSProperties} onClick={() => select(1)}>
                {aboutHow.next}
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Cara 2: cómo trabajamos */}
            <div id="about-face-1" role="tabpanel" aria-labelledby="about-tab-1" className={styles.face} data-state={state(1)} inert={face !== 1}>
              <div className="section-head">
                <h2 className={`section-title ${styles.rise}`} style={{ "--i": 0 } as CSSProperties}>
                  {howItWorks.title}
                </h2>
              </div>
              <ol className={styles.steps} aria-label={aboutHow.stepsLabel} style={{ "--p": step / (STEP_COUNT - 1) } as CSSProperties}>
                <span className={styles.track} aria-hidden="true" />
                <span className={styles.fill} aria-hidden="true" />
                {howItWorks.steps.map((item, i) => (
                  <li key={item.title} className={styles.rise} style={{ "--i": i + 1 } as CSSProperties}>
                    <button type="button" className={styles.step} aria-current={step === i ? "step" : undefined} data-active={step === i ? "" : undefined} data-done={i < step ? "" : undefined} onClick={() => pickStep(i)}>
                      <span className={styles.dot} aria-hidden="true">
                        <LineIcon name={item.icon} size={24} />
                      </span>
                      <span className={styles.stepTitle}>{item.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <p key={step} className={`${styles.detail} ${styles.rise}`} style={{ "--i": 5 } as CSSProperties} aria-live="polite">
                {howItWorks.steps[step].text}
              </p>
            </div>
          </div>
        </div>

        {/* La foto no cambia entre caras */}
        <div className={aboutStyles.team} data-reveal="" data-face={face}>
          <div className={aboutStyles.picture}>
            <span className={aboutStyles.leafCoral} aria-hidden="true" />
            <span className={aboutStyles.leafPeach} aria-hidden="true" />
            <div className={aboutStyles.photo}>
              {about.photo ? (
                <Image src={about.photo.src} alt={about.photo.alt} fill sizes="(max-width: 900px) 100vw, 640px" />
              ) : (
                <p className={aboutStyles.pending}>{about.photoPending}</p>
              )}
            </div>
          </div>
          <span className={aboutStyles.rope} aria-hidden="true" />
          <ul className={aboutStyles.members}>
            {about.verbs.map((verb, index) => (
              <li key={verb} style={threadDelay(index)}>
                <svg width="20" height="52" viewBox="0 0 20 52" aria-hidden="true">
                  <path pathLength="1" d="M10 0V50" />
                  {KNOTS[index % KNOTS.length].map((y) => (
                    <circle key={y} cx="10" cy={y} r="5.5" />
                  ))}
                </svg>
                <b>{verb}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
