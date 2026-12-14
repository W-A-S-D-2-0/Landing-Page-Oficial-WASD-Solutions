"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { notFound } from "@/data/content";
import { LogoMark } from "@/components/ui/Logo";
import styles from "./LeafGame.module.css";

/** Hojas que hay que atrapar para volver al inicio. */
const GOAL = 10;
/** Hojas que pueden estar cayendo a la vez. */
const POOL = 9;
/** Tamaño de la K, en px. */
const PLAYER = 52;
/** Qué tan cerca (en px) debe estar la hoja del centro de la K para atraparla. */
const CATCH_X = 34;
/** Velocidad de la K con el teclado, en px por segundo. */
const KEY_SPEED = 620;
/** Suavidad del seguimiento (más alto = más rápido). */
const FOLLOW = 13;
/** Espera antes de ir al inicio al ganar, en ms. */
const WIN_DELAY = 1500;
/** Tiempo máximo entre cuadros, para no dar saltos tras cambiar de pestaña. */
const MAX_DT = 0.05;

type Leaf = { on: boolean; x: number; y: number; baseX: number; speed: number; phase: number; sway: number; spin: number; size: number };

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Página 404 jugable: la K se mueve con el mouse, el dedo o las teclas A y D
 * y atrapa las hojas del isotipo que caen. Con 10 hojas vuelve al inicio.
 * No se pierde nunca: es un juego tranquilo. Siempre hay además un enlace normal.
 * Todo el movimiento se dibuja directamente en el DOM (sin pasar por React)
 * para que sea fluido.
 */
export function LeafGame() {
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLSpanElement>(null);
  const leafNodes = useRef<Array<HTMLElement | null>>([]);
  const wonRef = useRef(false);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);

  useEffect(() => {
    const area = stage.current;
    const kay = player.current;
    if (!area || !kay) return;

    let width = area.clientWidth;
    let height = area.clientHeight;
    let x = width / 2;
    let target = x;
    let tilt = 0;
    let caught = 0;
    let spawnIn = 0.4;
    let clock = 0;
    let last = performance.now();
    let frame = 0;
    const keys = { left: false, right: false };
    const leaves: Leaf[] = Array.from({ length: POOL }, () => ({ on: false, x: 0, y: 0, baseX: 0, speed: 0, phase: 0, sway: 0, spin: 0, size: 0 }));

    const observer = new ResizeObserver(() => {
      width = area.clientWidth;
      height = area.clientHeight;
      x = clamp(x, PLAYER / 2, width - PLAYER / 2);
      target = clamp(target, PLAYER / 2, width - PLAYER / 2);
    });
    observer.observe(area);

    const onPointer = (event: PointerEvent) => {
      const rect = area.getBoundingClientRect();
      target = clamp(event.clientX - rect.left, PLAYER / 2, width - PLAYER / 2);
      setStarted(true);
    };
    const onKey = (event: KeyboardEvent, down: boolean) => {
      // Escribir en el chat no mueve la K.
      if (event.ctrlKey || event.metaKey || event.altKey || event.target instanceof HTMLInputElement) return;
      const key = event.key.toLowerCase();
      if (key === "a" || key === "arrowleft") keys.left = down;
      else if (key === "d" || key === "arrowright") keys.right = down;
      else return;
      event.preventDefault();
      if (down) setStarted(true);
    };
    const onKeyDown = (event: KeyboardEvent) => onKey(event, true);
    const onKeyUp = (event: KeyboardEvent) => onKey(event, false);
    area.addEventListener("pointermove", onPointer);
    area.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const spawn = () => {
      const leaf = leaves.find((item) => !item.on);
      if (!leaf) return;
      leaf.on = true;
      leaf.size = rand(18, 28);
      leaf.baseX = rand(leaf.size, width - leaf.size);
      leaf.x = leaf.baseX;
      leaf.y = -leaf.size;
      leaf.speed = rand(130, 210);
      leaf.phase = rand(0, Math.PI * 2);
      leaf.sway = rand(10, 28);
      leaf.spin = rand(-120, 120);
    };

    const bump = () => kay.animate([{ scale: "1" }, { scale: "1.22" }, { scale: "1" }], { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, MAX_DT);
      last = now;
      clock += dt;

      if (keys.left) target -= KEY_SPEED * dt;
      if (keys.right) target += KEY_SPEED * dt;
      target = clamp(target, PLAYER / 2, width - PLAYER / 2);

      const before = x;
      x += (target - x) * (1 - Math.exp(-FOLLOW * dt));
      const velocity = dt > 0 ? (x - before) / dt : 0;
      tilt += (clamp(velocity / 45, -16, 16) - tilt) * (1 - Math.exp(-10 * dt));
      const playerY = height - PLAYER - 14;
      kay.style.transform = `translate(${x - PLAYER / 2}px, ${playerY}px) rotate(${tilt}deg)`;

      if (!wonRef.current) {
        spawnIn -= dt;
        if (spawnIn <= 0) {
          spawn();
          spawnIn = rand(0.45, 0.9);
        }
      }

      leaves.forEach((leaf, index) => {
        const node = leafNodes.current[index];
        if (!node) return;
        if (!leaf.on) {
          node.style.opacity = "0";
          return;
        }
        leaf.y += leaf.speed * dt;
        leaf.x = leaf.baseX + Math.sin(clock * 1.6 + leaf.phase) * leaf.sway;
        const centerY = leaf.y + leaf.size / 2;
        const withinX = Math.abs(leaf.x - x) < CATCH_X;
        const withinY = centerY > playerY + 4 && centerY < playerY + PLAYER - 6;
        if (withinX && withinY && !wonRef.current) {
          leaf.on = false;
          node.style.opacity = "0";
          caught += 1;
          bump();
          setScore(caught);
          if (caught >= GOAL) {
            wonRef.current = true;
            setWon(true);
          }
          return;
        }
        if (leaf.y > height + 30) {
          leaf.on = false;
          node.style.opacity = "0";
          return;
        }
        node.style.opacity = "1";
        node.style.width = `${leaf.size * 1.9}px`;
        node.style.height = `${leaf.size}px`;
        node.style.transform = `translate(${leaf.x - leaf.size}px, ${leaf.y}px) rotate(${clock * leaf.spin}deg) skewX(-28deg)`;
      });

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      area.removeEventListener("pointermove", onPointer);
      area.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    if (!won) return;
    const timer = window.setTimeout(() => router.push("/"), WIN_DELAY);
    return () => window.clearTimeout(timer);
  }, [won, router]);

  return (
    <div className={styles.game}>
      <div ref={stage} className={styles.stage} role="application" aria-label={notFound.gameLabel} data-won={won ? "" : undefined}>
        {Array.from({ length: POOL }, (_, index) => (
          <i
            key={index}
            ref={(node) => {
              leafNodes.current[index] = node;
            }}
            className={index % 2 ? styles.peach : styles.coral}
            aria-hidden="true"
          />
        ))}
        <span ref={player} className={styles.player} aria-hidden="true">
          <LogoMark size={PLAYER} />
        </span>
        {!started && !won && <p className={styles.hint}>{notFound.start}</p>}
        {won && (
          <p className={styles.win}>
            <span aria-hidden="true">
              <svg viewBox="0 0 48 48" width="40" height="40">
                <path d="M6 22 24 7l18 15v19a2 2 0 0 1-2 2H30V30H18v13H8a2 2 0 0 1-2-2Z" fill="var(--logo-coral)" />
                <path d="M18 43V30h12v13" fill="var(--logo-peach)" />
              </svg>
            </span>
            {notFound.win}
          </p>
        )}
      </div>

      <div className={styles.progress} aria-live="polite">
        <span>
          {notFound.leaves} <strong>{score}</strong> {notFound.of} {GOAL}
        </span>
        <span className={styles.pips} aria-hidden="true">
          {Array.from({ length: GOAL }, (_, index) => (
            <i key={index} data-on={index < score ? "" : undefined} />
          ))}
        </span>
      </div>
    </div>
  );
}
