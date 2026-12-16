"use client";

import { useState, type CSSProperties } from "react";
import { serviceIcons, services } from "@/data/content";
import { chat } from "@/data/chat";
import { chatLink } from "@/lib/chat";
import { ArrowRight, LineIcon } from "@/components/ui/Icons";
import styles from "./Services.module.css";

const NUMBER = (index: number) => String(index + 1).padStart(2, "0");

/**
 * Los cuatro servicios como paneles de color de la marca: uno abierto y tres
 * plegados. Al pasar el mouse, enfocar o tocar un panel, se abre y los demás
 * se pliegan. Sin JavaScript se ven los cuatro abiertos, uno sobre otro.
 */
export function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="servicios" className="section" aria-labelledby="servicios-title">
      <div className="container">
        <header className="section-head">
          <h2 id="servicios-title" className="section-title" data-reveal="mask">
            {services.title} <span className="hl">{services.titleHighlight}</span>
          </h2>
          {services.aside && (
            <p className="section-aside" data-reveal="">
              {services.aside}
            </p>
          )}
        </header>

        <ul className={styles.panels} data-reveal="">
          {services.items.map((item, i) => (
            <li
              key={item.key}
              className={`${styles.panel} ${styles[`tone${i}`]}`}
              data-open={open === i ? "" : undefined}
              style={{ "--i": i } as CSSProperties}
              onMouseEnter={() => setOpen(i)}
            >
              {/* El panel entero es un botón: sirve para abrirlo con el dedo o con el teclado */}
              <button type="button" className={styles.pick} aria-expanded={open === i} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
                <span className={styles.letter} aria-hidden="true">
                  {item.key}
                </span>
                <span className={styles.top} aria-hidden="true">
                  <span className={styles.icon}>
                    <LineIcon name={serviceIcons[item.key]} size={26} />
                  </span>
                  <span className={styles.no}>{NUMBER(i)}</span>
                </span>
                <span className={styles.vname}>{item.name}</span>
              </button>

              <div className={styles.inner} inert={open !== i}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <a
                  {...chatLink({ say: chat.say.service(item.name), answers: { services: [item.name] } }, { type: "service", service: item.name })}
                  className={styles.ask}
                  data-track="chat_open"
                  data-track-label={`servicio-${item.key}`}
                >
                  {services.cta}
                  <ArrowRight size={17} />
                  <span className="sr-only">
                    sobre {item.name} {chat.opens}
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
