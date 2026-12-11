"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { notFound } from "@/data/content";
import { LogoMark } from "@/components/ui/Logo";
import styles from "./KeyGame.module.css";

/** Tamaño de cada paso, de la K y de la casa, en px. */
const STEP = 28;
const PIECE = 48;
/** Distancia a la que la K «llega» a la casa. */
const REACH = 40;
/** Espera antes de ir al inicio al ganar, en ms. */
const WIN_DELAY = 1300;

type Direction = "up" | "left" | "down" | "right";

const KEYS: Record<string, Direction> = {
  w: "up",
  arrowup: "up",
  a: "left",
  arrowleft: "left",
  s: "down",
  arrowdown: "down",
  d: "right",
  arrowright: "right",
};

/** Teclas en pantalla, en su lugar del teclado: W arriba, A S D abajo. */
const PAD: Array<{ key: string; dir: Direction; area: string }> = [
  { key: "W", dir: "up", area: "1 / 2" },
  { key: "A", dir: "left", area: "2 / 1" },
  { key: "S", dir: "down", area: "2 / 2" },
  { key: "D", dir: "right", area: "2 / 3" },
];

/**
 * Página 404 jugable: la K (isotipo) se mueve con W, A, S y D, las flechas o
 * los botones, hasta la casa. Al llegar, vuelve al inicio. Siempre hay además
 * un enlace normal para volver.
 */
export function KeyGame() {
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [pos, setPos] = useState({ x: 20, y: 0 });

  // Mide el escenario (y vuelve a medir si cambia de tamaño).
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
      setPos((current) => ({
        x: Math.min(current.x, width - PIECE),
        y: current.y === 0 ? height - PIECE - 20 : Math.min(current.y, height - PIECE),
      }));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const house = { x: Math.max(size.w - PIECE - 24, 0), y: 24 };
  /** La K llegó a la casa. */
  const won = size.w > 0 && Math.abs(pos.x - house.x) < REACH && Math.abs(pos.y - house.y) < REACH;

  const move = useCallback(
    (dir: Direction) => {
      if (won || size.w === 0) return;
      setPos((current) => {
        const next = { ...current };
        if (dir === "up") next.y = Math.max(0, current.y - STEP);
        if (dir === "down") next.y = Math.min(size.h - PIECE, current.y + STEP);
        if (dir === "left") next.x = Math.max(0, current.x - STEP);
        if (dir === "right") next.x = Math.min(size.w - PIECE, current.x + STEP);
        return next;
      });
    },
    [won, size],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const dir = KEYS[event.key.toLowerCase()];
      if (!dir || event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      move(dir);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  useEffect(() => {
    if (!won) return;
    const timer = window.setTimeout(() => router.push("/"), WIN_DELAY);
    return () => window.clearTimeout(timer);
  }, [won, router]);

  return (
    <div className={styles.game}>
      <div ref={stage} className={styles.stage} role="application" aria-label={notFound.gameLabel} data-won={won ? "" : undefined}>
        <span className={styles.house} style={{ transform: `translate(${house.x}px, ${house.y}px)` }} aria-hidden="true">
          <svg viewBox="0 0 48 48" width={PIECE} height={PIECE}>
            <path d="M6 22 24 7l18 15v19a2 2 0 0 1-2 2H30V30H18v13H8a2 2 0 0 1-2-2Z" fill="var(--logo-coral)" />
            <path d="M18 43V30h12v13" fill="var(--logo-peach)" />
          </svg>
        </span>
        <span className={styles.piece} style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }} aria-hidden="true">
          <LogoMark size={PIECE} />
        </span>
        {won && <p className={styles.win}>{notFound.win}</p>}
      </div>

      <div className={styles.pad}>
        {PAD.map((button) => (
          <button
            key={button.key}
            type="button"
            style={{ gridArea: button.area }}
            onClick={() => move(button.dir)}
            aria-label={`${notFound.buttons[button.dir]} (${button.key})`}
          >
            {button.key}
          </button>
        ))}
      </div>
      <p className={styles.touch}>{notFound.touch}</p>
    </div>
  );
}
