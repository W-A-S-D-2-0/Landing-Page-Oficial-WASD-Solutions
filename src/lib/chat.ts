import { chat, goals, kinds, serviceWords, topics } from "@/data/chat";
import { services } from "@/data/content";
import { faq } from "@/data/faq";
import { site } from "@/data/site";
import { normalizePeruPhone } from "@/lib/lead";
import { whatsappUrl, type WhatsAppIntent } from "@/lib/whatsapp";

/** Lógica del chat guiado, sin React: qué pregunta toca, cómo entiende cada respuesta y la propuesta final. */

export type Goal = keyof typeof goals | "other";

export type Answers = {
  kind?: string;
  goal?: Goal;
  services?: string[];
  detail?: string;
  business?: string;
  name?: string;
  phone?: string;
  /** Proyecto que le gustó, si abrió el chat desde ahí. */
  reference?: string;
  /** Preguntas que el chat no supo responder. */
  questions?: string[];
};

const STEPS = ["kind", "goal", "services", "detail", "business", "name", "phone"] as const;
export type Step = (typeof STEPS)[number] | "done";

/** Lo que pasa después de un mensaje. `faq`: se ofrecen las preguntas frecuentes. */
export type Turn = { answers: Answers; say: string[]; faq?: boolean };

/** Con qué se abre el chat desde un botón de la página. */
export type Preset = { say?: string; answers?: Answers };

/** Desde este largo, un texto cuenta como explicación del proyecto y no como una pregunta o un botón. */
const LONG_TEXT = 40;
const GREETING = /^(hola|hey|que tal|buen[oa]s?( dias| tardes| noches)?)[\s!.,]*$/;
const THANKS = /^(ok|okay|ya|listo|perfecto|(muchas )?gracias)[\s!.,]*$/;
const HUMAN = /(hablar|comunicar|contactar).*(persona|asesor|alguien|humano|ustedes)/;
const QUESTION = /[?¿]|^(cuant[oa]s?|cual(es)?|como|que|donde|cuando|quien|precios?|costo|puedo|pueden|hacen|dan|emiten|trabajan|tienen|aceptan|(quiero|quisiera|me gustaria) saber)\b/;

/** Rubro de quien no encaja en los demás. */
const OTHER_KIND = kinds[kinds.length - 1];

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export const nextStep = (answers: Answers): Step => STEPS.find((step) => answers[step] === undefined) ?? "done";

/** Cuánto falta para la propuesta. */
export const progress = (answers: Answers) => ({
  done: STEPS.filter((step) => answers[step] !== undefined).length,
  total: STEPS.length,
});

/** La pregunta que toca hacer. */
export function ask(answers: Answers): string {
  const goal = answers.goal ?? "other";
  const firstName = answers.name?.split(" ")[0] ?? "";
  const step = nextStep(answers);
  switch (step) {
    case "services":
    case "detail":
      return chat.ask[step][goal];
    case "phone":
    case "done":
      return chat.ask[step](firstName);
    default:
      return chat.ask[step];
  }
}

function findServices(text: string): string[] {
  const plain = normalize(text);
  return services.items.filter((item) => text.includes(item.name) || serviceWords[item.key].test(plain)).map((item) => item.name);
}

/** Guarda la respuesta del paso; si no sirve, devuelve el mensaje de error. */
function save(answers: Answers, step: Step, text: string): Answers | string {
  switch (step) {
    case "kind": {
      const kind = kinds.find((item) => item.label === text) ?? kinds.find((item) => item.match.test(normalize(text)));
      if (text.length <= LONG_TEXT) return { ...answers, kind: kind?.label ?? text };
      const found = findServices(text);
      return {
        ...answers,
        kind: kind?.label ?? OTHER_KIND.label,
        services: answers.services ?? (found.length > 0 ? found : undefined),
        detail: answers.detail ?? text,
      };
    }
    case "goal": {
      const plain = normalize(text);
      const keys = Object.keys(goals) as (keyof typeof goals)[];
      const goal = keys.find((key) => goals[key].label === text) ?? keys.find((key) => goals[key].match.test(plain)) ?? "other";
      const found = findServices(text);
      return {
        ...answers,
        goal,
        services: answers.services ?? (found.length > 0 ? found : undefined),
        detail: answers.detail ?? (text.length > LONG_TEXT ? text : undefined),
      };
    }
    case "services": {
      const found = findServices(text);
      const isButton = text.split(", ").every((part) => services.items.some((item) => item.name === part));
      return {
        ...answers,
        services: found.length > 0 ? found : [text],
        detail: answers.detail ?? (!isButton && text.length > LONG_TEXT ? text : undefined),
      };
    }
    case "name": {
      const name = text.replace(/^(me llamo|mi nombre es|soy)\s+/i, "");
      return name.length < 2 || /\d/.test(name) ? chat.errors.name : { ...answers, name };
    }
    case "phone": {
      const phone = normalizePeruPhone(text);
      return /^9\d{8}$/.test(phone) ? { ...answers, phone } : chat.errors.phone;
    }
    case "detail":
    case "business":
      return text.length < 2 ? chat.errors[step] : { ...answers, [step]: text };
    case "done":
      return { ...answers, questions: [...(answers.questions ?? []), text] };
  }
}

/** Responde a un mensaje del visitante. */
export function reply(answers: Answers, raw: string): Turn {
  const text = raw.trim();
  const plain = normalize(text);
  const step = nextStep(answers);

  if (text === chat.faqChip) return { answers, say: [chat.faqAsk], faq: true };
  if (GREETING.test(plain)) return { answers, say: [chat.hello, ask(answers)] };
  if (step === "done" && THANKS.test(plain)) return { answers, say: [ask(answers)] };

  const explaining = step === "detail" && text.length > LONG_TEXT;
  if (!explaining && HUMAN.test(plain)) return { answers, say: [chat.humanReply] };
  if (!explaining && QUESTION.test(plain)) {
    const known = faq.find((item) => item.question === text) ?? [...topics, ...faq].find((item) => item.match.test(plain));
    if (known) return { answers, say: [known.answer, ask(answers)] };
    // Sin signos puede ser otra cosa: una empresa llamada «Como en casa», por ejemplo.
    if (/[?¿]/.test(text)) {
      return { answers: { ...answers, questions: [...(answers.questions ?? []), text] }, say: [chat.noted, ask(answers)] };
    }
  }

  const saved = save(answers, step, text);
  if (typeof saved === "string") return { answers, say: [saved] };
  if (step === "kind") {
    const { hook } = kinds.find((item) => item.label === saved.kind) ?? OTHER_KIND;
    return { answers: saved, say: [hook, ask(saved)] };
  }
  return { answers: saved, say: [step === "done" ? chat.added : ask(saved)] };
}

/** Aplica lo que ya se sabe por el botón que abrió el chat. */
export function applyPreset(answers: Answers, preset: Preset): Turn {
  const next = { ...answers, ...preset.answers };
  return { answers: next, say: [chat.ok, ask(next)] };
}

/** Lo que contó el cliente, ordenado como una propuesta. */
export function proposal(answers: Answers) {
  const { goal, business, kind, reference } = answers;
  const items = {
    services: answers.services ?? [],
    detail: answers.detail ? [answers.detail] : [],
    reference: reference ? [reference] : [],
    questions: answers.questions ?? [],
  };
  const keys = Object.keys(chat.proposal.sections) as (keyof typeof items)[];
  return {
    title: business && business !== chat.noName ? business : chat.proposal.untitled,
    subtitle: [kind, goal && goal !== "other" ? goals[goal].label : undefined].filter(Boolean).join(" · "),
    sections: keys.map((key) => ({ ...chat.proposal.sections[key], items: items[key] })).filter((section) => section.items.length > 0),
    name: answers.name ?? "",
    phone: (answers.phone ?? "").replace(/(\d{3})(?=\d)/g, "$1 "),
  };
}

/**
 * Guarda la conversación en el panel de Kodena (POST /api/chat) para que el equipo la vea
 * aunque el cliente no llegue a enviar el WhatsApp. Se llama en cada turno con todo el chat;
 * si falla no pasa nada: el cliente sigue con su WhatsApp.
 */
export function saveChat(id: string, messages: { mine: boolean; text: string }[], answers: Answers) {
  if (!site.panelUrl || !messages.some((message) => message.mine)) return;
  fetch(`${site.panelUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    body: JSON.stringify({
      id,
      completa: nextStep(answers) === "done",
      propuesta: proposal(answers),
      mensajes: messages.map((message) => ({ de: message.mine ? "cliente" : "bot", texto: message.text })),
    }),
  }).catch(() => {});
}

/**
 * Link que envía la propuesta. Punto ÚNICO para guardar las conversaciones más
 * adelante (Supabase, CRM…). Hoy abre WhatsApp con el mensaje escrito
 * (con imagen, solo el saludo: la imagen la envía el cliente).
 */
export function proposalUrl(answers: Answers, withImage = false): string {
  const { title, subtitle, sections, name, phone } = proposal(answers);
  const services = sections.find(({ label }) => label === chat.proposal.sections.services.label);
  const blocks = withImage
    ? [
        chat.proposal.withImage(name, title),
        [subtitle && `_${subtitle}_`, services && `${services.label}: ${services.items.join(", ")}`].filter(Boolean).join("\n"),
        chat.proposal.imageBelow,
      ]
    : [
    chat.proposal.hello(name),
    `*${title}*\n_${subtitle}_`,
    ...sections.map(({ label, items }) => [`*${label}*`, ...items.map((item) => `- ${item}`)].join("\n")),
    `Celular: ${phone}`,
    chat.proposal.bye,
      ];
  return whatsappUrl({ type: "lead", message: blocks.join("\n\n") });
}

/** Propiedades de un enlace que abre el chat. Sin JavaScript, o donde no hay chat, abre WhatsApp. */
export const chatLink = (preset: Preset = {}, fallback: WhatsAppIntent = { type: "general" }) => ({
  href: whatsappUrl(fallback),
  target: "_blank",
  rel: "noopener noreferrer",
  "data-chat": JSON.stringify(preset),
});
