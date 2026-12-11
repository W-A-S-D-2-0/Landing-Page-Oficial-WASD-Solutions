import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "@/data/content";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { LeafGame } from "@/components/game/LeafGame";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: notFound.title,
  robots: { index: false },
};

/** 404: un pequeño juego para volver al inicio, con un enlace normal siempre visible. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenido" className={`container ${styles.page}`}>
        <span className={styles.code} aria-hidden="true">
          404
        </span>
        <h1 className={styles.title}>{notFound.title}</h1>
        <p className={styles.text}>{notFound.text}</p>
        <LeafGame />
        <Link href="/" className="btn btn-outline">
          {notFound.home}
        </Link>
      </main>
      <Footer />
    </>
  );
}
