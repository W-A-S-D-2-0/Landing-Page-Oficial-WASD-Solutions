"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./Deco.module.css";

/** Piezas del racimo: posición (unidades de 14 px), forma, color y recorrido del vaivén en px. */
const CLUSTER = [
  { x: 2, y: 0, kind: "dot", tone: "ink", dx: 7, dy: 9 },
  { x: 0.2, y: 1, kind: "leafA", tone: "coral", dx: -9, dy: 6 },
  { x: 3.2, y: 1.2, kind: "dot", tone: "coral", dx: 10, dy: -8 },
  { x: 1.2, y: 2.1, kind: "leafB", tone: "peach", dx: 9, dy: 7 },
  { x: 4.2, y: 2.2, kind: "dotSm", tone: "peach", dx: -8, dy: 10 },
  { x: 0, y: 3.2, kind: "dotSm", tone: "ink", dx: 8, dy: -9 },
  { x: 3, y: 3.2, kind: "dot", tone: "ink", dx: -10, dy: -7 },
] as const;

/** true cuando el adorno entra en pantalla (una sola vez): ahí empieza su entrada. */
function useSeen<T extends HTMLElement>() {
  const node = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = node.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { node, seen };
}

/**
 * Racimo de las hojas del isotipo (el mismo de la portada): se arma una vez
 * al aparecer y después flota con un vaivén muy suave. Solo adorno.
 * `scale` lo agranda o lo achica.
 */
export function Cluster({ scale = 1, className = "" }: { scale?: number; className?: string }) {
  const { node, seen } = useSeen<HTMLSpanElement>();
  return (
    <span ref={node} className={`${styles.cluster} ${className}`} data-seen={seen ? "" : undefined} style={{ "--s": scale } as CSSProperties} aria-hidden="true">
      {CLUSTER.map((piece, index) => (
        <i key={index} className={`${styles[piece.kind]} ${styles[piece.tone]}`} style={{ "--x": piece.x, "--y": piece.y, "--n": index, "--dx": `${piece.dx}px`, "--dy": `${piece.dy}px` } as CSSProperties} />
      ))}
    </span>
  );
}

/**
 * Dos hojas grandes (coral y durazno) que asoman por detrás de un elemento,
 * como en la foto del equipo. El padre debe tener position: relative; el
 * contenido va encima. Entran una sola vez, deslizándose desde detrás.
 */
export function Blades({ className = "" }: { className?: string }) {
  const { node, seen } = useSeen<HTMLSpanElement>();
  return (
    <span ref={node} className={`${styles.blades} ${className}`} data-seen={seen ? "" : undefined} aria-hidden="true">
      <i className={styles.bladeCoral} />
      <i className={styles.bladePeach} />
    </span>
  );
}
