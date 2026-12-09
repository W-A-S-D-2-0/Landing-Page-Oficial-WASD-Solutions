import type { CSSProperties } from "react";
import Image from "next/image";
import { hero } from "@/data/content";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { ArrowRight, WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./Hero.module.css";

type Shot = { src: string; domain: string; priority?: boolean };

/** Ventana de navegador con la captura de una web publicada. */
function WebFrame({ src, domain, priority }: Shot) {
  return (
    <div className={styles.window}>
      <p className={styles.bar}>
        <i />
        <i />
        <i />
        <span>{domain}</span>
      </p>
      <Image src={src} alt="" width={1440} height={900} sizes="(max-width: 1060px) 340px, 40vw" priority={priority} />
    </div>
  );
}

/** Celular con la captura de la versión móvil. */
function PhoneFrame({ src }: { src: string }) {
  return (
    <div className={styles.device}>
      <Image src={src} alt="" width={390} height={844} sizes="190px" />
    </div>
  );
}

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

/**
 * Portada: titular centrado y, abajo, los trabajos reales en un abanico sin
 * huecos (Doomsday, Woodland al centro y Kapital). Las piezas entran una vez,
 * de abajo hacia arriba; sin movimiento se ven ya colocadas. Son capturas de
 * webs publicadas, por eso la tira es decorativa para lectores de pantalla.
 */
export function Hero() {
  const { left, center, right } = hero.showcase;
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <span className={styles.cluster} aria-hidden="true">
        {CLUSTER.map((piece, index) => (
          <i
            key={index}
            className={`${styles[piece.kind]} ${styles[piece.tone]}`}
            style={{ "--x": piece.x, "--y": piece.y, "--n": index, "--dx": `${piece.dx}px`, "--dy": `${piece.dy}px` } as CSSProperties}
          />
        ))}
      </span>
      <div className={styles.top}>
        <h1 id="hero-title" className={styles.title}>
          {hero.title.before} <span className="hl">{hero.title.highlight}</span>
          <span className="sr-only">. {site.description}</span>
        </h1>
        <p className={styles.subtitle}>{hero.subtitle}</p>
        <div className={styles.ctas}>
          <a
            href={whatsappUrl({ type: "demo" })}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            data-track="demo_cta_click"
            data-track-label="hero"
          >
            <WhatsAppIcon size={22} />
            {hero.primaryCta}
            <span className="sr-only">(se abre WhatsApp)</span>
          </a>
          <a href="#proyectos" className={styles.projects}>
            {hero.projectsCta}
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      <div className={styles.strip} aria-hidden="true">
        <div className={styles.track}>
          <div className={`${styles.item} ${styles.sideWeb} ${styles.webL}`} style={{ "--i": 0 } as CSSProperties}>
            <WebFrame src={left.web} domain={left.domain} />
          </div>
          <div className={`${styles.item} ${styles.sidePhone} ${styles.phoneL}`} style={{ "--i": 1 } as CSSProperties}>
            <PhoneFrame src={center.mobile} />
          </div>
          <div className={`${styles.item} ${styles.main}`} style={{ "--i": 2 } as CSSProperties}>
            <WebFrame src={center.web} domain={center.domain} priority />
          </div>
          <div className={`${styles.item} ${styles.sidePhone} ${styles.phoneR}`} style={{ "--i": 3 } as CSSProperties}>
            <PhoneFrame src={right.mobile} />
          </div>
          <div className={`${styles.item} ${styles.sideWeb} ${styles.webR}`} style={{ "--i": 4 } as CSSProperties}>
            <WebFrame src={right.web} domain={right.domain} />
          </div>
        </div>
      </div>
    </section>
  );
}
