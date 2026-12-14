import { MARK, WORD } from "@/components/ui/Logo";
import { chat } from "@/data/chat";
import { site } from "@/data/site";
import { proposal, type Answers } from "@/lib/chat";

/** Ancho de la imagen en px; el alto depende de cuánto contó el cliente. */
export const PROPOSAL_WIDTH = 1080;
const PAD = 80;
const CARD_PAD = 56;

/** Parte un texto en líneas que caben en `max`; también las palabras larguísimas (links). */
function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const lines = [""];
  for (const word of text.split(/\s+/)) {
    const candidate = `${lines.at(-1)} ${word}`.trim();
    if (ctx.measureText(candidate).width <= max) {
      lines[lines.length - 1] = candidate;
      continue;
    }
    if (lines.at(-1)) lines.push("");
    for (const letter of word) {
      if (ctx.measureText(lines.at(-1) + letter).width > max) lines.push("");
      lines[lines.length - 1] += letter;
    }
  }
  return lines;
}

/** Dibuja la propuesta del cliente como una imagen con la marca, lista para enviar. */
export async function proposalImage(answers: Answers): Promise<{ file: File; height: number }> {
  const css = getComputedStyle(document.documentElement);
  const token = (name: string) => css.getPropertyValue(name).trim();
  const font = (weight: number, size: number) => `${weight} ${size}px ${token("--font-body")}`;
  await document.fonts.load(font(700, 40));

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Sin canvas");

  // Primero se mide todo (para saber el alto) y después se pinta en orden.
  const paint: (() => void)[] = [];
  let y = 0;
  const write = (text: string, size: number, weight: number, tone: string, x = PAD) => {
    ctx.font = font(weight, size);
    for (const line of wrap(ctx, text, PROPOSAL_WIDTH - x * 2)) {
      const baseline = y + size;
      paint.push(() => {
        ctx.font = font(weight, size);
        ctx.fillStyle = token(tone);
        ctx.fillText(line, x, baseline);
      });
      y += size * 1.28;
    }
  };

  const check = (x: number, center: number) => {
    ctx.fillStyle = token("--logo-coral");
    ctx.beginPath();
    ctx.arc(x, center, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = token("--deep-title");
    ctx.lineWidth = 6;
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x - 10, center);
    ctx.lineTo(x - 3, center + 8);
    ctx.lineTo(x + 11, center - 8);
    ctx.stroke();
  };

  const { title, subtitle, sections, name, phone } = proposal(answers);

  y = 236;
  write(chat.proposal.eyebrow, 38, 700, "--deep-accent");
  y += 6;
  write(title, 92, 800, "--deep-title");
  y += 10;
  write(subtitle, 44, 500, "--deep-muted");

  y += 44;
  const cardTop = y;
  let cardBottom = 0;
  paint.push(() => {
    ctx.fillStyle = token("--deep-text");
    ctx.beginPath();
    ctx.roundRect(PAD - 32, cardTop, PROPOSAL_WIDTH - (PAD - 32) * 2, cardBottom - cardTop, 48);
    ctx.fill();
  });
  y += CARD_PAD;
  for (const { label, items } of sections) {
    write(label, 36, 700, "--accent-strong", PAD + 24);
    y += 8;
    for (const item of items) {
      const center = y + 33;
      paint.push(() => check(PAD + 48, center));
      write(item, 48, 600, "--deep", PAD + 94);
      y += 8;
    }
    y += 34;
  }
  cardBottom = y + CARD_PAD - 34;

  y = cardBottom + 52;
  write(name, 56, 700, "--deep-title");
  write(phone, 48, 500, "--deep-accent");
  y += 26;
  write(site.tagline, 36, 500, "--deep-muted");

  // Cambiar el tamaño borra el lienzo, así que va después de medir.
  canvas.width = PROPOSAL_WIDTH;
  canvas.height = Math.ceil(y + PAD - 24);
  ctx.fillStyle = token("--deep");
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const shape = (d: string, tone: string) => {
    ctx.fillStyle = token(tone);
    ctx.fill(new Path2D(d));
  };
  // Las hojas del isotipo, grandes, saliendo por la esquina.
  ctx.save();
  ctx.translate(700, -90);
  ctx.scale(3.9, 3.9);
  shape(MARK[1].d, "--logo-coral");
  shape(MARK[2].d, "--logo-peach");
  ctx.restore();
  // El logo (mismas medidas que <Logo>), con la barra y el nombre en marfil.
  ctx.save();
  ctx.translate(PAD - 43, 46);
  ctx.scale(1.2, 1.2);
  WORD.forEach((d) => shape(d, "--deep-text"));
  ctx.translate(36, 20);
  ctx.scale(0.74, 0.74);
  shape(MARK[0].d, "--deep-text");
  shape(MARK[1].d, "--logo-coral");
  shape(MARK[2].d, "--logo-peach");
  ctx.restore();

  paint.forEach((draw) => draw());

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Sin imagen");
  return { file: new File([blob], chat.proposal.fileName, { type: blob.type }), height: canvas.height };
}
