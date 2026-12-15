/**
 * Preguntas frecuentes. Se usan en el acordeón y en los datos
 * estructurados FAQPage (SEO): respuestas cortas pero completas.
 */

/** `match`: cómo reconoce el chat la pregunta cuando la escriben (en minúsculas y sin tildes). */
export type FaqItem = { question: string; answer: string; match: RegExp };

export const faq: FaqItem[] = [
  {
    question: "¿Y si no me gusta la demo?",
    answer: "La demo es gratis y sin compromiso. La vemos juntos por WhatsApp y la ajustamos hasta que te convenza.",
    match: /demo|no me gusta/,
  },
  {
    question: "¿La web es mía?",
    answer: "Sí. El contenido, las fotos y el dominio son tuyos. Si algún día te vas, te los entregamos.",
    match: /es mi[ao]|dominio|propiedad|duen[ao]/,
  },
  {
    question: "¿Puedo pedir cambios?",
    answer: "Sí, cuando quieras y por WhatsApp. Los cambios pequeños están incluidos en tu mensualidad.",
    match: /cambio|modific/,
  },
  {
    question: "¿Emiten factura y trabajan fuera de Lima?",
    answer: "Sí. Te damos boleta o factura electrónica y trabajamos con negocios y empresas de todo el Perú.",
    match: /factura|boleta|provincia|fuera de lima/,
  },
];
