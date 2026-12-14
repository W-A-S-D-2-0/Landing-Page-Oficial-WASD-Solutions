import { site } from "@/data/site";

/**
 * Único helper para armar links de WhatsApp. Usa api.whatsapp.com porque wa.me
 * rompe los emojis del mensaje.
 * Cada intención tiene su propio mensaje pre-escrito.
 */

export type WhatsAppIntent =
  | { type: "general" }
  | { type: "demo" }
  | { type: "demoFor"; business: string; description: string; service: string }
  | { type: "project"; projectName: string }
  | { type: "service"; service: string }
  | { type: "lead"; message: string };

const messages = {
  general: "Hola Kodena, quiero información sobre una web para mi proyecto.",
  demo: "Hola Kodena, quiero mi demo gratis. Les cuento de mi proyecto:",
  demoFor: (business: string, description: string, service: string) =>
    [
      "Hola Kodena, quiero mi demo gratis.",
      business && `Mi proyecto: ${business}.`,
      description && `A qué se dedica: ${description}.`,
      `Me interesa ${service}.`,
    ]
      .filter(Boolean)
      .join(" "),
  service: (service: string) => `Hola Kodena, quiero información sobre ${service} para mi proyecto.`,
  project: (projectName: string) =>
    `Hola Kodena, vi el proyecto de ${projectName} y quiero algo así para mi proyecto.`,
} as const;

export function whatsappMessage(intent: WhatsAppIntent): string {
  switch (intent.type) {
    case "general":
      return messages.general;
    case "demo":
      return messages.demo;
    case "demoFor":
      return messages.demoFor(intent.business.trim(), intent.description.trim().replace(/\.$/, ""), intent.service);
    case "project":
      return messages.project(intent.projectName);
    case "service":
      return messages.service(intent.service.toLowerCase());
    case "lead":
      return intent.message;
  }
}

export function whatsappUrl(intent: WhatsAppIntent = { type: "general" }): string {
  const number = site.contact.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(whatsappMessage(intent));
  return `https://api.whatsapp.com/send?phone=${number}&text=${text}`;
}
