import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Condiciones de la garantía | Kodena",
  description: "Condiciones de la garantía de resultados de Kodena.",
  alternates: { canonical: "/garantia/" },
  // Sin enlaces ni garantía publicada por ahora: que no aparezca en Google.
  robots: { index: false },
};

export default function GarantiaPage() {
  return (
    <LegalPage title="Condiciones de la garantía" updated="[FECHA]">
      <p>[CONDICIONES DE LA GARANTÍA]</p>
    </LegalPage>
  );
}
