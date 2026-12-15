/**
 * Textos de las secciones de la landing. Edita aquí sin tocar componentes.
 * Regla: no inventar clientes, testimonios, reseñas ni cifras de resultados.
 * Las cifras visibles (48 h, 60 días) son condiciones de la oferta.
 */

/** Identificador interno de cada servicio (no se muestra en la web). */
export type KeyLetter = "W" | "A" | "S" | "D";

/** Íconos de línea disponibles en src/components/ui/Icons.tsx. */
export type IconName = "monitor" | "clock" | "whatsapp" | "shield" | "chat" | "calendar" | "phone" | "heart" | "zap" | "check" | "cup" | "scissors" | "bag" | "book" | "building";

/** Ícono de cada servicio. */
export const serviceIcons: Record<KeyLetter, IconName> = { W: "monitor", A: "chat", S: "calendar", D: "phone" };

/* ───────────────────────── Header ───────────────────────── */

export const header = {
  cta: "Contáctanos",
  /** Encima del número en el header (solo se muestra si el número es real). */
  phoneLabel: "Escríbenos por WhatsApp",
  menuOpen: "Abrir menú",
  menuClose: "Cerrar menú",
  theme: { toDark: "Cambiar a tema oscuro", toLight: "Cambiar a tema claro" },
};

/* ───────────────────────── Hero ───────────────────────── */

/**
 * Portada: titular, un botón a WhatsApp y los trabajos reales en un abanico.
 * Las capturas son de webs publicadas (carpeta /public/proyectos). De izquierda
 * a derecha: Doomsday, Woodland (al centro, la más grande) y Kapital. Los dos
 * celulares son el de Woodland (junto a su web) y el de Kapital.
 */
export const hero = {
  /** El título se arma así: before + highlight (en coral). */
  title: { before: "Webs, asistentes y apps para tu", highlight: "negocio o empresa" },
  subtitle: "Lista en 48 horas. La ves antes de pagar.",
  primaryCta: "Solicita tu demo gratis",
  projectsCta: "Mira lo que hicimos",
  showcase: {
    left: { domain: "doomsday-ivory.vercel.app", web: "/proyectos/doomsday-web.jpg" },
    center: { domain: "woodlandpe.com", web: "/proyectos/woodland-web.jpg", mobile: "/proyectos/woodland-celular.jpg" },
    right: { domain: "kapital-landing-nine.vercel.app", web: "/proyectos/kapital-web.jpg", mobile: "/proyectos/kapital-celular.jpg" },
  },
};

/* ───────────────────────── Quiénes somos ───────────────────────── */

/**
 * El significado de Kodena en dos frases, una sola foto de los tres y la cuerda
 * con nudos (como un quipu) con un hilo bajo cada integrante.
 */
export const about = {
  eyebrow: "Quiénes somos",
  title: "Código con raíz peruana.",
  text: "Nuestros antepasados construyeron, conectaron y ordenaron información. Nosotros lo hacemos en digital.",
  /**
   * Foto real de los tres juntos, horizontal 16:9. Si es null se ve el espacio
   * marcado. Nunca fotos de stock ni con IA.
   */
  photo: {
    src: "/equipo/equipo.webp",
    alt: "Los tres integrantes de Kodena sonriendo en una calle de Lima, con polos negros de Kodena",
  } as null | { src: string; alt: string },
  photoPending: "Foto de los tres juntos",
  /**
   * Una palabra bajo cada persona de la foto, de izquierda a derecha. Sin
   * nombres ni roles: el equipo prefiere no exponerse de más.
   */
  verbs: ["Construir", "Conectar", "Organizar"],
};

/* ───────────────────────── Antes y después ───────────────────────── */

/** Ejemplo ilustrativo de un día sin y con Kodena (no son datos de un cliente). */
export const beforeAfter = {
  title: { before: "Tus clientes te buscan en internet.", highlight: "¿Te encuentran?" },
  aside: "",
  before: {
    tag: "Hoy",
    title: "Respondes lo mismo todo el día",
    items: ["No apareces en Google", "Se te pasan mensajes"],
    chat: {
      header: "WhatsApp",
      contact: "Taller Rápido",
      unread: 23,
      messages: [
        { text: "¿Precio del cambio de aceite?", time: "11:42 p. m." },
        { text: "¿Atienden hoy?", time: "11:58 p. m." },
        { text: "¿Dónde quedan?", time: "7:15 a. m." },
        { text: "¿Hola?", time: "7:16 a. m." },
        { text: "Necesito un turno ya", time: "8:03 a. m." },
      ],
      late: "Respondiste 6 horas después",
      input: "Mensaje",
    },
    /** Reloj que cuenta las horas sin responder mientras llegan los mensajes. */
    clock: { label: "Sin responder", hours: 6, unit: "h", sub: "23 mensajes sin leer" },
  },
  after: {
    tag: "Con Kodena",
    title: "Atiende aunque estés ocupado",
    items: ["Te encuentran en Google", "Responde al instante"],
    /** Tarjeta que aparece cuando el deslizador descubre la web. */
    card: { label: "Atendido", title: "Al instante", sub: "Turno: mañana, 10 a. m." },
    phone: {
      name: "Taller Rápido",
      cover: "Mecánica y mantenimiento en San Miguel",
      agent: "Asistente de Taller Rápido",
      reply: "Sí, mañana atendemos de 8 a. m. a 6 p. m. ¿Te separo un turno?",
      cta: "Reservar turno",
      chips: ["Mecánica", "Frenos", "Aceite"],
      doneTitle: "Turno registrado",
      done: "Mañana, 10:00 a. m.",
    },
  },
  hint: "Desliza para comparar",
  sliderLabel: "Comparar cómo es hoy y cómo sería con Kodena",
  note: "Ejemplo ilustrativo.",
};

/* ───────────────────────── Armado en vivo ───────────────────────── */

/**
 * "Mira cómo quedaría tu negocio": el visitante escribe el nombre de su
 * negocio, a qué se dedica y qué necesita (W, A, S o D), y a la derecha se
 * arma un ejemplo distinto según el servicio. Sin datos, una demo automática
 * recorre negocios de rubros variados. Todo es ilustrativo.
 */
export type HeroService = {
  key: KeyLetter;
  /** Texto del botón para elegir el servicio. */
  chip: string;
  /** Cómo se nombra el servicio en el mensaje de WhatsApp. */
  name: string;
  /** Pasos que se marcan mientras se arma el ejemplo (siempre 5). */
  steps: [string, string, string, string, string];
};

export const liveDemo = {
  /** Etiqueta sobre la vista previa. */
  live: "En vivo",
  title: "Mira cómo quedaría tu proyecto",
  subtitle: "Escribe tu nombre y míralo.",
  fields: {
    name: { label: "¿Cómo se llama tu proyecto?", placeholder: "Ej.: Dulce Antojo" },
    description: { label: "¿A qué se dedica?", placeholder: "Ej.: Repostería artesanal con delivery en Surco" },
    service: { label: "¿Qué necesitas?" },
  },
  defaults: {
    name: "Tu proyecto",
    description: "Lo que hace tu proyecto, contado en una línea",
  },
  primaryCta: "Quiero esto para mi proyecto",
  note: "Ejemplo ilustrativo.",
  previewLabel: "Vista previa que se arma en vivo",
  readyLabel: "Lista para publicar",
  defaultDomain: "tumarca.pe",

  services: [
    { key: "W", chip: "Página web", name: "una página web", steps: ["Tu marca", "Portada", "Servicios", "Botón de WhatsApp", "Lista"] },
    { key: "A", chip: "Agentes especializados", name: "un agente especializado en mi proyecto", steps: ["Tu marca", "Lo que sabe", "Respuestas", "Acciones", "Listo"] },
    { key: "S", chip: "Reservas y pedidos", name: "un sistema de reservas y pedidos", steps: ["Tu marca", "Resumen del día", "Agenda", "Pagos y avisos", "Lista"] },
    { key: "D", chip: "App web o móvil", name: "una app web o móvil", steps: ["Tu marca", "Pantallas", "Catálogo", "Notificaciones", "Lista"] },
  ] as HeroService[],

  /** Negocios de ejemplo (rubros variados) para la demo automática. */
  samples: [
    { name: "Dulce Antojo", description: "Repostería artesanal con delivery en Surco", service: "W" },
    { name: "Taller Rápido", description: "Mecánica y mantenimiento de autos en San Miguel", service: "A" },
    { name: "Estudio Vida", description: "Clases de pilates y yoga para todas las edades", service: "S" },
    { name: "Ferretería Central", description: "Materiales de construcción con envío a obra", service: "D" },
    { name: "Ruta Sur", description: "Transporte de personal para empresas en Lima", service: "W" },
  ] as Array<{ name: string; description: string; service: KeyLetter }>,

  /** Textos de las vistas previas (genéricos: sirven para cualquier rubro). */
  preview: {
    web: {
      items: ["Lo que ofrecemos", "Horarios y ubicación", "Opiniones de clientes"],
      action: "Escríbenos por WhatsApp",
      bubble: "Hola, ¿en qué te ayudamos?",
      bubbleFrom: "Agente de atención",
    },
    /** Agente con IA dentro de la web del negocio (no necesariamente WhatsApp). */
    agent: {
      /** Cabecera: "Agente de {nombre}" y "Experto en {a qué se dedica}". */
      title: "Agente de",
      specialty: "Experto en",
      training: "Aprendiendo…",
      online: "En línea",
      knowledgeLabel: "Aprendió de tu proyecto",
      knowledge: ["Servicios", "Precios", "Horarios", "Preguntas frecuentes"],
      customer1: "Hola, ¿me ayudas a elegir?",
      /** La respuesta se arma con el nombre del negocio. */
      agent1Before: "Claro. Soy el agente de",
      agent1After: "Conozco nuestros servicios, precios y horarios. ¿Qué necesitas?",
      customer2: "¿Me pueden atender mañana?",
      actionTitle: "Solicitud registrada para mañana",
      actionText: "Aviso enviado al equipo",
      input: "Pregúntale lo que quieras…",
      ready: "Listo para atender",
    },
    system: {
      panel: "Panel de",
      kpis: [
        { label: "Reservas de hoy", value: "8" },
        { label: "Pedidos", value: "5" },
        { label: "Pagos por confirmar", value: "2" },
      ],
      agendaTitle: "Agenda de hoy",
      agenda: ["10:00 a. m. · Reserva confirmada", "12:30 p. m. · Pedido para recoger", "4:00 p. m. · Cita nueva desde la web"],
      payment: "Adelanto por Yape recibido",
      reminder: "Recordatorio enviado por WhatsApp",
    },
    app: {
      tabs: ["Inicio", "Catálogo", "Pedidos", "Perfil"],
      cards: ["Lo nuevo", "Lo más pedido"],
      list: ["Producto destacado", "Promoción de la semana", "Arma tu pedido"],
      action: "Pedir ahora",
      notification: "Tu pedido está en camino",
    },
  },
};


/** Pantalla de entrada. */
export const intro = {
  tagline: "Soluciones digitales para tu proyecto",
};

/* ───────────────────────── Servicios ───────────────────────── */

/** Cuatro servicios en tarjetas, con nombres claros (la letra es solo la firma). */
export type Service = {
  key: KeyLetter;
  name: string;
  description: string;
  /** Lo que incluye, en etiquetas cortas. */
  tags: string[];
};

/** Textos de las miniaturas animadas de cada servicio (ilustrativas). */
export const serviceDemos = {
  web: { url: "tumarca.pe", title: "Tu marca", products: ["Torta", "Café", "Caja"] },
  agent: { ask: "¿Hacen tortas para el sábado?", reply: "Sí. ¿Para cuántas personas?" },
  booking: { day: "Sábado", slot: "Mesa para 4 · 8:00 p. m.", weekdays: ["L", "M", "M", "J", "V", "S", "D"] },
  app: { title: "Pedido registrado", text: "Torta de chocolate, 15 personas", button: "Aceptar" },
};

export const services: { title: string; titleHighlight: string; aside: string; cta: string; items: Service[] } = {
  title: "Lo que armamos para",
  titleHighlight: "tu negocio o empresa",
  aside: "",
  cta: "Preguntar",
  items: [
    {
      key: "W",
      name: "Páginas web profesionales",
      description: "Para negocios y empresas: que te encuentren, te escriban y te pidan cotización.",
      tags: ["Lista en 48 horas"],
    },
    {
      key: "A",
      name: "Agentes especializados",
      description: "Responde dudas y cotizaciones a cualquier hora.",
      tags: ["Web y WhatsApp"],
    },
    {
      key: "S",
      name: "Reservas y pedidos",
      description: "Agenda, pedidos y pagos en un solo lugar.",
      tags: ["Yape y Plin"],
    },
    {
      key: "D",
      name: "App a tu medida",
      description: "Accesos para clientes, paneles internos y apps.",
      tags: ["Web o móvil"],
    },
  ],
};

/* ───────────────────────── Proyecto: Woodland Perú ───────────────────────── */

/**
 * Nuestro primer cliente. Solo datos verificables del proyecto: no publicar
 * cifras de ventas ni resultados sin la validación de Woodland.
 * Capturas en /public/proyectos (tomadas de la web publicada).
 */
export type ProjectCase = {
  id: string;
  /** Nombre en la pestaña y en el título. */
  name: string;
  /** «Proyecto real» solo con permiso del cliente; si no, «Proyecto». */
  label: string;
  /** Línea corta junto a la etiqueta (opcional). */
  context?: string;
  intro: string;
  /** Razón social, solo para lectores de pantalla. */
  client?: string;
  url: string;
  images: {
    desktop: { src: string; alt: string };
    mobile: { src: string; alt: string };
    /** Dirección que se muestra en la barra de la ventana. */
    domain: string;
  };
  items: Array<{ key: KeyLetter; title: string; text: string }>;
};

export const projectsSection = {
  title: "Proyectos",
  tabsLabel: "Elige un proyecto",
  urlLabel: "Ver la web",
  cta: "Quiero algo así",
};

/**
 * Proyectos para mostrar, con capturas de sus webs publicadas en /public/proyectos.
 * Solo datos verificables y visibles en la web: nada de cifras ni resultados del cliente
 * sin su validación. El primero abre la sección.
 */
export const projects: ProjectCase[] = [
  {
    id: "woodland",
    name: "Woodland Perú",
    label: "Proyecto real",
    context: "Hackathon Transforma+ MIPYME 2026",
    intro: "Tablas artesanales de teca.",
    client: "Corporación Wood Land Peru S.A.C.",
    url: "https://woodlandpe.com/",
    images: {
      desktop: { src: "/proyectos/woodland-web.jpg", alt: "Portada de la web de Woodland Perú: una tabla de teca con carne a la parrilla y el lema «Sostenibilidad hecha lujo»" },
      mobile: { src: "/proyectos/woodland-celular.jpg", alt: "La web de Woodland Perú vista en un celular, con el botón «Habla con Teca»" },
      domain: "woodlandpe.com",
    },
    items: [
      { key: "W", title: "Web y catálogo", text: "Colecciones y regalos." },
      { key: "A", title: "Teca, su asistente", text: "Cotiza por chat." },
      { key: "S", title: "Sistema interno", text: "Pedidos e inventario." },
    ],
  },
  {
    id: "kapital",
    name: "Kapital",
    label: "Proyecto",
    intro: "Transporte corporativo en Lima.",
    url: "https://kapital-landing-nine.vercel.app/",
    images: {
      desktop: { src: "/proyectos/kapital-web.jpg", alt: "Portada de la web de Kapital: vista aérea de Lima y el lema «Tu gente llega a tiempo»" },
      mobile: { src: "/proyectos/kapital-celular.jpg", alt: "La web de Kapital vista en un celular, con el botón «Solicitar cotización»" },
      domain: "kapital-landing-nine.vercel.app",
    },
    items: [
      { key: "W", title: "Web corporativa", text: "Servicios y unidades." },
      { key: "S", title: "Cotización", text: "Un botón para pedirla." },
      { key: "D", title: "Acceso de clientes", text: "Ingreso desde la web." },
    ],
  },
  {
    id: "aula20",
    name: "Aula 20",
    label: "Proyecto",
    intro: "Academia preuniversitaria en Lima y Callao.",
    url: "https://aula20-xi.vercel.app/",
    images: {
      desktop: { src: "/proyectos/aula20-web.jpg", alt: "Portada de la web de Aula 20: el lema «Tú decides a dónde ingresar» y un grupo de tutores" },
      mobile: { src: "/proyectos/aula20-celular.jpg", alt: "La web de Aula 20 vista en un celular, con el botón «Quiero matricularme»" },
      domain: "aula20-xi.vercel.app",
    },
    items: [
      { key: "W", title: "Web de la academia", text: "Ciclos, sedes y docentes." },
      { key: "A", title: "Matrícula por WhatsApp", text: "Un toque desde el celular." },
      { key: "D", title: "Intranet", text: "Ingreso desde la web." },
    ],
  },
  {
    id: "doomsday",
    name: "Doomsday",
    label: "Proyecto",
    intro: "Maratón personal de 26 títulos.",
    url: "https://doomsday-ivory.vercel.app/",
    images: {
      desktop: { src: "/proyectos/doomsday-web.jpg", alt: "Portada de la web «El camino a Doomsday»: una maratón de 26 títulos con sus carátulas" },
      mobile: { src: "/proyectos/doomsday-celular.jpg", alt: "La web de la maratón vista en un celular, con el botón «Comenzar maratón»" },
      domain: "doomsday-ivory.vercel.app",
    },
    items: [
      { key: "W", title: "Web de la maratón", text: "26 títulos en orden." },
      { key: "S", title: "Mi progreso", text: "Marca lo que ya viste." },
      { key: "D", title: "Cronología", text: "El orden para verlos." },
    ],
  },
];

/* ───────────────────────── Cómo trabajamos ───────────────────────── */

export const howItWorks = {
  title: "Cómo trabajamos",
  aside: "",
  steps: [
    { icon: "whatsapp" as IconName, title: "Nos cuentas tu proyecto", text: "En el chat, en un minuto." },
    { icon: "monitor" as IconName, title: "Ves tu demo gratis", text: "En tu celular." },
    { icon: "clock" as IconName, title: "Lista en 48 horas", text: "Con tus cambios." },
    { icon: "check" as IconName, title: "Ves resultados", text: "Cada semana, cuántos te escribieron." },
  ],
};

export const guarantee = {
  title: "Garantía de 60 días",
  text: "Sin los contactos acordados, el siguiente mes es gratis.",
  linkLabel: "Condiciones",
  href: "/garantia/",
};

/* ───────────────────────── Formulario (cierre) ───────────────────────── */

export const leadForm = {
  title: "Pide tu demo gratis",
  intro: "Te la mandamos por WhatsApp.",
  orWhatsapp: "¿Prefieres escribirnos directo?",
  whatsappCta: "Abrir WhatsApp",
  submit: "Quiero mi demo",
  businessTypes: ["Cafetería", "Restaurante", "Peluquería o barbería", "Consultorio", "Tienda", "Empresa", "Otro tipo de proyecto"],
  labels: {
    name: "Tu nombre",
    business: "Nombre de tu proyecto o marca",
    businessType: "Rubro",
    businessTypePlaceholder: "Elige tu rubro",
    whatsapp: "Tu WhatsApp",
    link: "Instagram o Google Maps (opcional)",
    privacyBefore: "Acepto la",
    privacyLink: "política de privacidad",
  },
  placeholders: {
    name: "Lucía",
    business: "Café del Parque",
    whatsapp: "987 654 321",
    link: "instagram.com/tumarca",
  },
  success: {
    title: "Listo.",
    text: "Abrimos WhatsApp con tu mensaje. Solo envíalo y te respondemos pronto.",
    fallback: "¿No se abrió WhatsApp? Toca aquí",
  },
  privacyNote: "Solo usamos tus datos para enviarte tu demo.",
};

/* ───────────────────────── Preguntas y footer ───────────────────────── */

export const faqSection = {
  title: "Preguntas frecuentes",
  more: "¿Otra duda?",
  moreCta: "Escríbenos",
  /** Chat de la derecha: tocas una pregunta y Kodena la responde. */
  chat: {
    name: "Kodena",
    status: "en línea",
    typing: "escribiendo…",
    greeting: "Toca una pregunta y te respondemos.",
    hint: "Elige una pregunta de la lista",
    done: "¿Te quedó otra duda? Cuéntanos en el chat.",
    doneCta: "Abrir el chat",
  },
  progress: { label: "Resueltas", of: "de" },
  listLabel: "Preguntas",
};

/** Globito del botón flotante de WhatsApp (aparece una sola vez por visita). */
export const chatBubble = {
  /** Lo que dice según la sección que se está viendo (por id); `inicio` también vale para el resto. */
  texts: {
    inicio: "¿Qué necesitas? Cuéntanos y armamos tu propuesta en un minuto.",
    servicios: "¿No sabes cuál necesitas? Te orientamos.",
    proyectos: "¿Quieres algo así para tu negocio o empresa?",
    preguntas: "¿Te quedó otra duda? Pregúntanos.",
  } as Record<string, string>,
  close: "Cerrar mensaje",
  delayMs: 6000,
};

export const footer = {
  phrase: "Soluciones digitales para tu proyecto.",
  soon: "Muy pronto",
  madeIn: "Hecho en Lima, Perú",
  backToTop: "Volver arriba",
  columns: { contact: "Contacto", legal: "Legal" },
  legalLinks: [
    { label: "Política de privacidad", href: "/privacidad/" },
    { label: "Términos y condiciones", href: "/terminos/" },
    { label: "Condiciones de la garantía", href: "/garantia/" },
  ],
  complaintsBook: "Libro de Reclamaciones",
  rights: "Todos los derechos reservados.",
};

/* ───────────────────────── Detalles escondidos ───────────────────────── */

/** Mensaje para quien abre la consola del navegador (F12). */
export const consoleHello = {
  title: "kodena",
  text: "¿Curioseando el código? Nosotros también. Si quieres algo así para tu proyecto, escríbenos por WhatsApp.",
};

/** Página 404: la K atrapa hojas y vuelve a casa. */
export const notFound = {
  title: "Esta página no existe",
  text: "Pero puedes volver jugando: atrapa 10 hojas con la K y te llevamos al inicio.",
  start: "Mueve el mouse o arrastra el dedo. En el teclado, A y D.",
  win: "¡Listo! Te llevamos al inicio…",
  home: "Volver al inicio",
  leaves: "Hojas",
  of: "de",
  gameLabel: "Juego: mueve la K de lado a lado para atrapar 10 hojas y volver al inicio",
};
