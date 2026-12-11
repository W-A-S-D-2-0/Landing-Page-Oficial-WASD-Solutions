"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties, MouseEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { header } from "@/data/content";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { ArrowRight, Close, Menu } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import styles from "./Header.module.css";

/** Distancia de scroll a partir de la cual la barra gana fondo. */
const SCROLLED_AFTER = 24;

/** Secciones a las que apunta el menú, en orden de aparición. */
const SECTIONS = ["servicios", "proyectos", "nosotros", "preguntas"];

/** Parte alta de la pantalla (fracción) desde la que una sección cuenta como activa. */
const ACTIVE_LINE = 0.35;

type Indicator = { x: number; w: number };

/**
 * Header fijo: logo a la izquierda, enlaces en una cápsula al centro, y a la
 * derecha el interruptor de tema y el botón a WhatsApp. Al bajar gana un fondo
 * con borde fino. En celular, menú desplegable accesible.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<Indicator | null>(null);
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const hovering = useRef(false);

  // En la portada, solo el ancla: «/#id» desde «/?fbclid=…» cambia de página y Next no baja a la sección.
  const sectionHref = (href: string) => (pathname === "/" ? href.replace(/^\//, "") : href);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > SCROLLED_AFTER);
      const line = window.innerHeight * ACTIVE_LINE;
      let current: string | null = null;
      for (const id of SECTIONS) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /** En la portada, el logo sube al inicio (el enlace a «/» no se mueve si ya estás en «/»). */
  const goHome = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", "/");
    setOpen(false);
  };

  /** Lleva el fondo deslizante al enlace dado (o lo oculta). */
  const moveTo = useCallback((element: Element | null | undefined) => {
    const list = listRef.current;
    if (!element || !list) return setIndicator(null);
    const base = list.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    setIndicator({ x: box.left - base.left, w: box.width });
  }, []);

  const restToActive = useCallback(() => {
    hovering.current = false;
    moveTo(active ? listRef.current?.querySelector(`[data-id="${active}"]`) : null);
  }, [active, moveTo]);

  // Cuando cambia la sección activa, el fondo descansa ahí (si no hay mouse encima).
  useEffect(() => {
    if (!hovering.current) restToActive();
  }, [restToActive]);

  // Cierra el menú con Escape o al pasar a escritorio.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 960 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={styles.header} data-scrolled={scrolled || open ? "" : undefined}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label={`${site.name}, ir al inicio`} onClick={goHome}>
          <Logo width={146} />
        </Link>

        <nav aria-label="Principal" className={styles.links}>
          <ul ref={listRef} onMouseLeave={restToActive}>
            <span
              className={styles.indicator}
              aria-hidden="true"
              style={{ transform: `translateX(${indicator?.x ?? 0}px)`, width: indicator?.w ?? 0, opacity: indicator ? 1 : 0 }}
            />
            {site.nav.map((item, index) => {
              const id = item.href.replace("/#", "");
              return (
                <li key={item.href} style={{ "--i": index } as CSSProperties}>
                  <Link
                    href={sectionHref(item.href)}
                    data-id={id}
                    aria-current={active === id ? "location" : undefined}
                    onMouseEnter={(e) => {
                      hovering.current = true;
                      moveTo(e.currentTarget);
                    }}
                    onFocus={(e) => moveTo(e.currentTarget)}
                    onBlur={restToActive}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.right}>
          <ThemeToggle labels={header.theme} />
          <a
            href={whatsappUrl({ type: "general" })}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-primary btn-sm ${styles.cta}`}
            data-track="whatsapp_click"
            data-track-label="header"
          >
            {header.cta}
            <ArrowRight size={16} />
            <span className="sr-only">(se abre WhatsApp)</span>
          </a>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? header.menuClose : header.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div id="menu-movil" className={styles.panel} hidden={!open}>
        <nav aria-label="Menú">
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={sectionHref(item.href)} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={whatsappUrl({ type: "general" })}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            data-track="whatsapp_click"
            data-track-label="menu-movil"
          >
            {header.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}
