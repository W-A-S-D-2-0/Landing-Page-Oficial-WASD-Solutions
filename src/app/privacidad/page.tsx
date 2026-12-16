import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad | Kodena",
  description: "Cómo Kodena trata tus datos personales, conforme a la Ley N.º 29733.",
  alternates: { canonical: "/privacidad/" },
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updated="16 de diciembre de 2026">
      <p>
        Esta política explica cómo {site.legal.businessName} (RUC {site.legal.ruc}), en adelante “Kodena”, trata los
        datos personales que nos compartes en este sitio, conforme a la Ley N.º 29733, Ley de Protección de Datos
        Personales, y su reglamento.
      </p>

      <h2>Qué datos recogemos</h2>
      <ul>
        <li>
          <strong>Formulario y chat:</strong> tu nombre, el nombre de tu negocio o proyecto, el rubro, tu número de
          WhatsApp, un link opcional (por ejemplo, tu Instagram) y lo que nos cuentes sobre lo que necesitas.
        </li>
        <li>
          <strong>Conversación del chat:</strong> guardamos lo que escribes en el chat de la web y las respuestas del
          asistente, aunque no termines la conversación ni nos envíes el WhatsApp, para poder responderte.
        </li>
        <li>
          <strong>Datos de navegación:</strong> si están activas, Google Analytics y el píxel de Meta registran de forma
          agregada las páginas que visitas y los botones que usas.
        </li>
      </ul>

      <h2>Para qué los usamos</h2>
      <ul>
        <li>Contactarte por WhatsApp para conversar sobre tu proyecto y mostrarte cómo quedaría.</li>
        <li>Preparar tu propuesta con la información que nos diste.</li>
        <li>Entender qué partes de la web funcionan mejor y mejorarla.</li>
      </ul>
      <p>No vendemos tus datos ni los usamos para enviarte publicidad de terceros.</p>

      <h2>Dónde se guardan y quién los ve</h2>
      <p>
        Solo el equipo de Kodena accede a tus datos, a través de un panel interno con usuario y contraseña. Se alojan
        en proveedores de infraestructura (Vercel y Neon) que pueden estar fuera del Perú. Cuando nos escribes por
        WhatsApp, esa conversación también queda en WhatsApp (Meta).
      </p>

      <h2>Cuánto tiempo los guardamos</h2>
      <p>
        Mientras sigamos en conversación sobre tu proyecto o mientras seas cliente. Si no hay avances en 12 meses, los
        eliminamos. Puedes pedir que los borremos antes en cualquier momento.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, cancelación u oposición (derechos ARCO) escribiendo a {site.contact.email}.
        Te responderemos dentro de los plazos que fija la ley. Si no estás conforme con la respuesta, puedes acudir a la
        Autoridad Nacional de Protección de Datos Personales.
      </p>

      <h2>Cambios</h2>
      <p>Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha.</p>
    </LegalPage>
  );
}
