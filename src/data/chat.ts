import { guarantee, services, type IconName } from "@/data/content";

/**
 * Textos del chat de Kodena. Es un chat guiado, sin IA: pregunta, entiende
 * botones o texto libre y arma un resumen. La lógica está en src/lib/chat.ts.
 */

/** A qué se dedica el cliente y lo primero que Kodena le responde. `match`: igual que en las etapas. */
export const kinds: { label: string; icon: IconName; match: RegExp; hook: string }[] = [
  {
    label: "Restaurante o café",
    icon: "cup",
    match: /restaurante|cafe|comida|polleria|cevicheria|\bbar\b|pasteleria|panaderia|torta|postre/,
    hook: "Imagina tu carta en el celular, con pedidos y reservas de mesa en un toque.",
  },
  {
    label: "Belleza o barbería",
    icon: "scissors",
    match: /belleza|barber|peluquer|salon|\bspa\b|\bunas\b|estetica/,
    hook: "Imagina que tus clientes reservan su turno solos, hasta de madrugada.",
  },
  {
    label: "Tienda",
    icon: "bag",
    match: /tienda|ropa|bodega|vendo|venta|calzado|joyer/,
    hook: "Imagina tu catálogo abierto las 24 horas, recibiendo pedidos mientras descansas.",
  },
  {
    label: "Salud",
    icon: "heart",
    match: /salud|consultorio|clinica|dentista|dental|doctor|psicolog|veterinari/,
    hook: "Imagina que tus pacientes sacan su cita en línea, sin llamar.",
  },
  {
    label: "Clases o academia",
    icon: "book",
    match: /clase|academia|curso|colegio|escuela|taller|profesor/,
    hook: "Imagina tus cursos en una web y a tus alumnos inscribiéndose solos.",
  },
  {
    label: "Empresa",
    icon: "building",
    match: /empresa|corporativ|transporte|logistic|industri|constructora|institucion|\bb2b\b/,
    hook: "Entendido. Para una empresa armamos web corporativa, cotización en línea y acceso para sus clientes.",
  },
  {
    label: "Otro rubro",
    icon: "zap",
    match: /^otr[oa]/,
    hook: "Cada proyecto lo hacemos a la medida.",
  },
];

/** En qué etapa está el proyecto. `match` reconoce lo mismo cuando lo escriben (en minúsculas y sin tildes). */
export const goals = {
  improve: { label: "Quiero mejorarlo", match: /mejor|arregl|renov|actualiz|redise/ },
  live: { label: "Ya está en marcha", match: /ya (tengo|esta|existe|funciona)|en marcha|en produccion|funcionando/ },
  idea: { label: "Es una idea", match: /\bidea|empez|comenz|desde cero|nuev[oa]/ },
};

export const chat = {
  name: "Kodena",
  status: "Armemos tu propuesta",
  progress: (done: number, total: number) => `Tu propuesta: ${done} de ${total}`,
  ready: "Tu propuesta está lista",
  typing: "Escribiendo…",
  open: "Chatea con nosotros",
  opens: "(se abre el chat)",
  close: "Cerrar el chat",
  log: "Conversación",
  human: "¿Prefieres una persona?",
  humanCta: "WhatsApp",
  placeholder: "Escribe aquí…",
  inputLabel: "Tu mensaje",
  send: "Enviar mensaje",
  next: "Continuar",

  greeting: "Hola. En un minuto armamos la propuesta de tu proyecto. Casi todo es con un toque.",
  hello: "¡Hola!",
  ok: "Perfecto.",
  noted: "Esa te la responde mejor el equipo. Ya la anoté.",
  added: "Listo, lo agregué para el equipo.",
  humanReply: "Claro. Arriba tienes el botón de WhatsApp para hablar con una persona del equipo.",
  faqChip: "Tengo una pregunta",
  faqAsk: "Dime, ¿qué quieres saber?",
  unsure: "Quiero que me orienten",
  noName: "Aún no tiene nombre",
  /** Opciones para quien no quiere escribir el detalle. */
  wishes: ["Que más gente me encuentre", "Responder más rápido", "Vender por internet", "Recibir cotizaciones en línea", "Verme más profesional"],

  ask: {
    kind: "¿A qué se dedica tu proyecto?",
    goal: "¿En qué etapa está tu proyecto?",
    services: {
      idea: "¿Qué te gustaría tener? Puedes marcar varias.",
      live: "¿Qué le sumamos? Puedes marcar varios.",
      improve: "Claro. ¿Qué quieres mejorar? Puedes marcar varias.",
      other: "Entiendo. ¿Qué servicio necesitas? Puedes marcar varios.",
    },
    detail: {
      idea: "¿Qué sueñas lograr con tu idea? Elige una opción o cuéntamelo a tu manera.",
      live: "¿Qué te gustaría lograr ahora? Elige una opción o cuéntamelo a tu manera.",
      improve: "¿Qué te gustaría que cambie? Elige una opción o cuéntamelo (si tienes un link, pégalo aquí).",
      other: "¿Qué te gustaría lograr? Elige una opción o cuéntamelo a tu manera.",
    },
    business: "¿Cómo se llama tu empresa o proyecto?",
    name: "Ya casi la tenemos. ¿Y tú cómo te llamas?",
    phone: (name: string) => `Un gusto, ${name}. Último dato: ¿a qué celular te escribimos?`,
    done: (name: string) => `Listo, ${name}. Mira cómo quedó tu propuesta.`,
  },

  errors: {
    detail: "Cuéntame un poquito más, con una frase basta.",
    business: "Escríbeme el nombre, por favor.",
    name: "Escríbeme tu nombre, por favor.",
    phone: "Revisa el número: son 9 dígitos y empieza con 9.",
  },

  privacy: { before: "Al enviar tu celular aceptas nuestra", link: "política de privacidad" },

  /** La propuesta que arma el chat: la imagen y el mensaje de WhatsApp. */
  proposal: {
    eyebrow: "Propuesta de proyecto",
    untitled: "Mi nuevo proyecto",
    fileName: "propuesta-kodena.png",
    sections: {
      services: { label: "Me gustaría tener" },
      detail: { label: "Quiero lograr" },
      reference: { label: "Me inspira" },
      questions: { label: "Además" },
    },
    hello: (name: string) => `Hola, Kodena. Soy *${name}* y quiero hacer realidad este proyecto:`,
    bye: "¿Cuándo empezamos?",
    /** Saludo que acompaña a la imagen: lo esencial, por si la imagen no llega. */
    withImage: (name: string, title: string) => `Hola, Kodena. Soy *${name}* y te envío la propuesta de *${title}*.`,
    imageBelow: "Va la propuesta en imagen:",
    contact: "Contacto",
    /** El envío va en dos pasos: una web no puede adjuntar la imagen en WhatsApp. */
    send: "Enviar por WhatsApp",
    sendImage: "Ahora envía tu imagen",
    save: "Guardar imagen",
    again: "Abrir el chat otra vez",
    restart: "Empezar de nuevo",
    howTouch: "Son dos toques: primero el saludo y luego tu imagen.",
    howDesk: "Tu imagen se copiará para que la pegues en el chat.",
    nextTouch: "Falta tu imagen. Tócala aquí, elige WhatsApp y el chat de Kodena.",
    pasted: "En el chat de Kodena, pega tu imagen (Ctrl + V) y envíala.",
    pastedTouch: "Tu imagen está copiada: en el chat de Kodena, mantén presionado, toca «Pegar» y envíala.",
    attach: "Guarda tu imagen y adjúntala en el chat de Kodena.",
    sent: "Se abrió WhatsApp con tu propuesta. Solo falta que la envíes.",
  },

  /** Lo que «dice» el visitante al abrir el chat desde un botón de la página. */
  say: {
    service: (name: string) => `Me interesa: ${name}`,
    project: (name: string) => `Quiero algo como ${name}`,
  },
};

/** Palabras con las que la gente nombra cada servicio (en minúsculas y sin tildes). */
export const serviceWords = {
  W: /\bwebs?\b|pagina|landing|tienda/,
  A: /agente|\bbot\b|chatbot|\bia\b|asistente|inteligencia/,
  S: /reserv|pedido|\bcitas?\b|turno|agend/,
  D: /\bapps?\b|aplicacion|sistema/,
};

/** Respuestas que el chat sabe, además de las preguntas frecuentes. Sin precios (decisión del equipo). */
export const topics: { match: RegExp; answer: string }[] = [
  {
    match: /precio|cuesta|costo|cuanto (es|sale|vale|seria|cobra)|cobran|tarifa|presupuesto/,
    answer: "Depende de lo que necesites. Cuéntame de tu proyecto y el equipo te da el precio, sin compromiso.",
  },
  {
    match: /demora|tarda|cuanto tiempo|plazo|48 horas|cuando (esta|queda|sale)/,
    answer: "Tu web queda lista en 48 horas. Lo demás depende de tu proyecto.",
  },
  { match: /garantia/, answer: `${guarantee.title}: ${guarantee.text.charAt(0).toLowerCase()}${guarantee.text.slice(1)}` },
  {
    match: /que (hacen|ofrecen|servicios)|cuales son (los|sus) servicios/,
    answer: `Hacemos: ${services.items.map((item) => item.name.toLowerCase()).join(", ")}.`,
  },
];
