"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/ui/Logo";
import styles from "./FooterMark.module.css";

/**
 * La K grande y muy tenue al fondo del pie de página. Sube y aparece una sola
 * vez, cuando el pie entra en pantalla. Es solo adorno: no se lee ni se toca.
 */
export function FooterMark() {
  const node = useRef<HTMLSpanElement>(null);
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
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={node} className={styles.mark} data-seen={seen ? "" : undefined} aria-hidden="true">
      <LogoMark size={460} />
    </span>
  );
}
