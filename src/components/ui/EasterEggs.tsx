"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { consoleHello } from "@/data/content";
import styles from "./EasterEggs.module.css";

/** La secuencia secreta: W, A, S y D, en ese orden. */
const SEQUENCE = ["w", "a", "s", "d"];
/** Evento de la ventana que lanza la lluvia de hojas (el chat lo usa al terminar una propuesta). */
export const LEAVES_EVENT = "kodena:hojas";
/** Cuánto dura la lluvia de hojas, en ms. */
const RAIN_MS = 2600;
/** Cuántas hojas caen. */
const LEAVES = 26;

type Leaf = { left: number; delay: number; duration: number; spin: number; tone: "coral" | "peach"; size: number };

/** true si el usuario está escribiendo en un campo (ahí W, A, S y D son letras, no un juego). */
const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

/**
 * Detalles escondidos de la página:
 * - Un saludo con el nombre en la consola del navegador.
 * - Si alguien teclea W, A, S y D seguidas, las teclas del pie se encienden
 *   y caen hojas del isotipo durante unos segundos (sin movimiento reducido).
 *   No corre en la página 404, donde esas teclas mueven la K.
 */
export function EasterEggs() {
  const pathname = usePathname();
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    console.info(
      `%c${consoleHello.title}%c\n${consoleHello.text}`,
      "font: 800 32px Inter, sans-serif; color: #f16e59; letter-spacing: -1px;",
      "font: 500 13px Inter, sans-serif; color: #123b49;",
    );
  }, []);

  useEffect(() => {
    let progress = 0;
    let timer = 0;
    const rain = () => {
      const root = document.documentElement;
      root.setAttribute("data-wasd", "");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setLeaves(
          Array.from({ length: LEAVES }, (_, index) => ({
            left: Math.random() * 100,
            delay: Math.random() * 700,
            duration: 1500 + Math.random() * 900,
            spin: (Math.random() - 0.5) * 540,
            tone: index % 2 ? "peach" : "coral",
            size: 14 + Math.random() * 16,
          })),
        );
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        root.removeAttribute("data-wasd");
        setLeaves([]);
      }, RAIN_MS + 700);
    };
    const onKey = (event: KeyboardEvent) => {
      if (pathname !== "/" || isTyping(event.target) || event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key.toLowerCase();
      progress = key === SEQUENCE[progress] ? progress + 1 : key === SEQUENCE[0] ? 1 : 0;
      if (progress < SEQUENCE.length) return;
      progress = 0;
      rain();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(LEAVES_EVENT, rain);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(LEAVES_EVENT, rain);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  if (leaves.length === 0) return null;

  return (
    <div className={styles.rain} aria-hidden="true">
      {leaves.map((leaf, index) => (
        <i
          key={index}
          className={styles[leaf.tone]}
          style={
            {
              left: `${leaf.left}%`,
              width: `${leaf.size * 2.2}px`,
              height: `${leaf.size}px`,
              "--delay": `${leaf.delay}ms`,
              "--duration": `${leaf.duration}ms`,
              "--spin": `${leaf.spin}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
