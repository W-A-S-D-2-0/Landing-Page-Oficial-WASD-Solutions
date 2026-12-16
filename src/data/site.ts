/**
 * Datos generales del sitio: marca, contacto, navegación, legales y SEO.
 * Edita aquí sin tocar componentes. Los valores entre [CORCHETES] son
 * placeholders pendientes (ver README.md).
 */

export const site = {
  name: "Kodena",
  shortName: "Kodena",
  tagline: "Soluciones digitales para tu proyecto.",
  description:
    "Webs, agentes con IA y apps a tu medida en Lima: reservas y pedidos, con una demo previa y reportes cada semana.",

  /** Panel interno de Kodena: recibe las conversaciones del chat. Vacío = no se guardan. */
  panelUrl: process.env.NEXT_PUBLIC_PANEL_URL ?? "https://kodena-crm.vercel.app",

  /** URL pública del sitio. Configúrala con NEXT_PUBLIC_SITE_URL. [DOMINIO] */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  contact: {
    /**
     * Número de WhatsApp en formato internacional, solo dígitos (51 + 9 dígitos).
     * Configúralo con NEXT_PUBLIC_WHATSAPP_NUMBER. [WHATSAPP]
     */
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "51906916715",
    /** Cómo se muestra el número en pantalla. */
    whatsappDisplay: "[WHATSAPP]",
    email: "[EMAIL]",
    city: "Lima, Perú",
  },

  social: [
    /** soon: se muestra atenuado con «Muy pronto» mientras no haya enlace real. */
    { label: "Instagram", href: "[URL INSTAGRAM]", soon: true },
    { label: "Facebook", href: "[URL FACEBOOK]" },
    { label: "TikTok", href: "[URL TIKTOK]" },
    { label: "LinkedIn", href: "[URL LINKEDIN]" },
  ],

  legal: {
    businessName: "[RAZÓN SOCIAL]",
    ruc: "[RUC]",
    complaintsBookUrl: "[URL LIBRO DE RECLAMACIONES]",
  },

  /** Menú principal del header. */
  nav: [
    { label: "Servicios", href: "/#servicios" },
    { label: "Proyectos", href: "/#proyectos" },
    { label: "Nosotros", href: "/#nosotros" },
    { label: "Preguntas", href: "/#preguntas" },
  ],

  seo: {
    title: "Webs, agentes con IA y apps en Lima | Kodena",
    description:
      "Creamos webs, agentes con IA y apps a tu medida en Lima. Empezamos con una demo de tu proyecto, lo publicamos contigo y te enviamos reportes cada semana.",
    keywords: [
      "páginas web para negocios en Lima",
      "diseño web Lima",
      "landing page para cafetería",
      "web para restaurantes Lima",
      "web para barberías",
      "web para consultorio dental",
      "agente con IA para negocios",
      "web corporativa para empresas",
      "chatbot WhatsApp IA",
      "sistema de reservas",
      "PYMEs Perú",
    ],
    ogImage: "/og-image.png",
  },
} as const;

/** true si el valor sigue siendo un placeholder del tipo "[ALGO]". */
export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim());
}

/** Devuelve el href si es real; si es placeholder, "#" para no romper la navegación. */
export function safeHref(value: string): string {
  return isPlaceholder(value) ? "#" : value;
}
