"use client";

import { useEffect, useEffectEvent, useRef, useState, type FormEvent, type MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import { chat, goals, kinds } from "@/data/chat";
import { chatBubble, serviceIcons, services, type IconName } from "@/data/content";
import { faq } from "@/data/faq";
import { applyPreset, ask, chatLink, nextStep, progress, proposal, proposalUrl, reply, saveChat, type Answers, type Preset, type Step, type Turn } from "@/lib/chat";
import { proposalImage, PROPOSAL_WIDTH } from "@/lib/proposal";
import { whatsappUrl } from "@/lib/whatsapp";
import { ArrowRight, ChatBubble, Check, Close, Collapse, Expand, LineIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { LEAVES_EVENT } from "@/components/ui/EasterEggs";
import { LogoMark } from "@/components/ui/Logo";
import styles from "./Chat.module.css";

const SEEN_KEY = "kodena-bubble-seen";
/** Cuánto «escribe» Kodena antes de responder, en ms. */
const TYPING_MS = 650;

type Message = { mine: boolean; text: string };
type Chip = { label: string; icon?: IconName };

const bot = (text: string): Message => ({ mine: false, text });
const START = [bot(chat.greeting), bot(ask({}))];

/** Respuestas con un toque en cada paso. */
const CHIPS: Partial<Record<Step, Chip[]>> = {
  kind: [...kinds, { label: chat.faqChip }],
  goal: [goals.idea, goals.live, goals.improve],
  services: [...services.items.map((item) => ({ label: item.name, icon: serviceIcons[item.key] })), { label: chat.unsure }],
  detail: chat.wishes.map((label) => ({ label })),
  business: [{ label: chat.noName }],
};

/** Etapas que ofrece el globito: tocar una ya empieza la conversación. */
const QUICK_GOALS = ["idea", "live", "improve"] as const;

const matches = (query: string) => window.matchMedia(query).matches;

/**
 * Chat de Kodena: botón flotante y ventana. Se abre desde cualquier enlace con
 * chatLink() (ver src/lib/chat.ts), que sin JavaScript abre WhatsApp. El globito
 * aparece una sola vez por visita, después de unos segundos.
 */
export function Chat() {
  const [bubble, setBubble] = useState(false);
  const [open, setOpen] = useState(false);
  const [big, setBig] = useState(false);
  const [messages, setMessages] = useState(START);
  const [answers, setAnswers] = useState<Answers>({});
  const [typing, setTyping] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [sent, setSent] = useState("");
  const [image, setImage] = useState<{ file: File; url: string; height: number } | null>(null);
  const [section, setSection] = useState("inicio");
  const launcher = useRef<HTMLAnchorElement>(null);
  const panel = useRef<HTMLElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef(0);
  /** Id de esta conversación en el panel; cambia al empezar de nuevo. */
  const conversation = useRef("");

  const step = nextStep(answers);
  const ready = step === "done" && !typing;
  const { done, total } = progress(answers);
  const { title, subtitle, sections, name, phone } = proposal(answers);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Cuando el chat termina de responder, la conversación completa va al panel de Kodena.
  useEffect(() => {
    if (typing) return;
    conversation.current ||= crypto.randomUUID();
    saveChat(conversation.current, messages, answers);
  }, [typing, messages, answers]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      // Sin almacenamiento disponible: se muestra igual, una vez por carga.
    }
    const wait = window.setTimeout(() => {
      setBubble(true);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        // Ignorar: el globito ya se mostró en esta carga.
      }
    }, chatBubble.delayMs);
    return () => window.clearTimeout(wait);
  }, []);

  // El globito comenta la sección que se está viendo.
  useEffect(() => {
    if (!bubble) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setSection(entry.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [bubble]);

  // La propuesta como imagen. Si no se puede dibujar, queda la ficha en texto.
  useEffect(() => {
    if (step !== "done") return;
    let stale = false;
    let url = "";
    proposalImage(answers).then(
      ({ file, height }) => {
        if (stale) return;
        url = URL.createObjectURL(file);
        setImage({ file, url, height });
      },
      (error) => console.error(error),
    );
    return () => {
      stale = true;
      URL.revokeObjectURL(url);
      setImage(null);
    };
  }, [step, answers]);

  const turn = (mine: string, next: Turn) => {
    setMessages((list) => [...list, { mine: true, text: mine }]);
    setAnswers(next.answers);
    setPicked([]);
    setText("");
    setShowFaq(false);
    setSent("");
    setTyping(true);
    const finished = step !== "done" && nextStep(next.answers) === "done";
    timer.current = window.setTimeout(
      () => {
        setMessages((list) => [...list, ...next.say.map(bot)]);
        setShowFaq(Boolean(next.faq));
        setTyping(false);
        if (finished) window.dispatchEvent(new Event(LEAVES_EVENT));
      },
      matches("(prefers-reduced-motion: reduce)") ? 0 : TYPING_MS,
    );
  };

  const send = (message: string) => {
    if (!typing && message.trim()) turn(message.trim(), reply(answers, message));
  };

  const restart = () => {
    setMessages(START);
    setAnswers({});
    setSent("");
    conversation.current = "";
  };

  // Cualquier enlace de la página con data-chat abre el chat en vez de WhatsApp.
  const onPageClick = useEffectEvent((event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>("[data-chat]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setOpen(true);
    setBubble(false);
    const preset = JSON.parse(link.dataset.chat || "{}") as Preset;
    if (!preset.say || typing) return;
    if (messages === START) setMessages([bot(chat.greeting)]);
    turn(preset.say, applyPreset(answers, preset));
  });

  useEffect(() => {
    const listener = (event: MouseEvent) => onPageClick(event);
    document.addEventListener("click", listener);
    return () => document.removeEventListener("click", listener);
  }, []);

  // Al abrir, el foco entra al chat (en el celular, sin levantar el teclado). Además, la
  // ventana sigue el alto visible para que el teclado no tape el campo de texto.
  useEffect(() => {
    const node = panel.current;
    const opener = launcher.current;
    if (!open || !node) return;
    if (matches("(pointer: fine)")) input.current?.focus();
    else node.focus();

    const view = window.visualViewport;
    const fit = () => {
      node.style.setProperty("--view-h", `${view?.height}px`);
      node.style.setProperty("--view-top", `${view?.offsetTop}px`);
    };
    if (view) fit();
    view?.addEventListener("resize", fit);
    view?.addEventListener("scroll", fit);
    return () => {
      view?.removeEventListener("resize", fit);
      view?.removeEventListener("scroll", fit);
      opener?.focus();
    };
  }, [open]);

  // El último mensaje siempre a la vista (solo dentro de la ventana).
  useEffect(() => {
    const card = log.current?.querySelector<HTMLElement>("[data-proposal]");
    log.current?.scrollTo({
      top: card ? card.offsetTop - 12 : log.current.scrollHeight,
      behavior: matches("(prefers-reduced-motion: reduce)") ? "auto" : "smooth",
    });
  }, [open, messages, typing, image, picked]);

  // Una web no puede adjuntar la imagen en WhatsApp. Paso 1: el saludo abre el chat de Kodena
  // (y la imagen queda copiada para pegarla). Paso 2: la imagen se comparte o se guarda.
  const touch = ready && matches("(pointer: coarse)");
  const canShare = Boolean(image && touch && navigator.canShare?.({ files: [image.file] }));

  const onSend = async () => {
    if (!image) return setSent(chat.proposal.sent);
    const copied =
      "ClipboardItem" in window &&
      (await navigator.clipboard.write([new ClipboardItem({ [image.file.type]: image.file })]).then(
        () => true,
        () => false,
      ));
    // Con espera: si el botón cambia en pleno clic, el navegador no abre el enlace.
    await new Promise((resolve) => window.setTimeout(resolve, 300));
    setSent(canShare ? chat.proposal.nextTouch : copied ? (touch ? chat.proposal.pastedTouch : chat.proposal.pasted) : chat.proposal.attach);
  };

  const onShare = (event: ReactMouseEvent) => {
    if (!image || !canShare) return;
    event.preventDefault();
    navigator.share({ files: [image.file] }).catch(() => {});
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(text);
  };

  const chips: Chip[] = showFaq ? faq.map((item) => ({ label: item.question })) : (CHIPS[step] ?? []);
  const teaser = chatBubble.texts[section] ?? chatBubble.texts.inicio;
  const multiple = step === "services" && !showFaq;
  const toggle = (chip: string) => setPicked((list) => (list.includes(chip) ? list.filter((item) => item !== chip) : [...list, chip]));

  return (
    <div className={styles.wrap} data-open={open ? "" : undefined}>
      {bubble && !open && (
        <div className={styles.bubble}>
          <a key={teaser} {...chatLink()} className={styles.bubbleText} data-track="chat_open" data-track-label="globito">
            {teaser}
          </a>
          <div className={styles.bubbleChips}>
            {QUICK_GOALS.map((goal) => (
              <a key={goal} {...chatLink({ say: goals[goal].label, answers: { goal } })} data-track="chat_open" data-track-label={`globito-${goal}`}>
                {goals[goal].label}
              </a>
            ))}
          </div>
          <button type="button" onClick={() => setBubble(false)} aria-label={chatBubble.close} className={styles.bubbleClose}>
            <Close size={14} />
          </button>
        </div>
      )}

      <a
        ref={launcher}
        {...chatLink()}
        className={styles.launcher}
        hidden={open}
        aria-haspopup="dialog"
        aria-label={chat.open}
        data-track="chat_open"
        data-track-label="flotante"
      >
        <ChatBubble size={28} />
        <span className={styles.label} aria-hidden="true">
          {chat.open}
        </span>
      </a>

      {open && (
        <section
          ref={panel}
          role="dialog"
          aria-label={`${chat.name}. ${chat.status}`}
          tabIndex={-1}
          className={styles.panel}
          data-big={big ? "" : undefined}
          onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
        >
          <header className={`${styles.head} on-deep`}>
            <span className={styles.avatar}>
              <LogoMark size={26} />
            </span>
            <p>
              <strong>{chat.name}</strong>
              <small>{typing ? chat.typing : step === "done" ? chat.ready : done > 0 ? chat.progress(done, total) : chat.status}</small>
            </p>
            <button type="button" className={`${styles.close} ${styles.size}`} onClick={() => setBig((value) => !value)} aria-label={big ? chat.collapse : chat.expand} aria-pressed={big}>
              {big ? <Collapse size={19} /> : <Expand size={19} />}
            </button>
            <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label={chat.close}>
              <Close size={20} />
            </button>
            <progress className={styles.progress} value={done} max={total} aria-label={chat.progress(done, total)} />
          </header>

          {!ready && (
            <p className={styles.human}>
              {chat.human}
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="chat">
                <WhatsAppIcon size={18} />
                {chat.humanCta}
              </a>
            </p>
          )}

          <div ref={log} className={styles.log}>
            <div className={styles.messages} role="log" aria-label={chat.log}>
              {messages.map((message, index) => (
                <p key={index} className={`${styles.message} ${message.mine ? styles.mine : styles.theirs}`}>
                  {message.text}
                </p>
              ))}
            </div>

            {typing && (
              <p className={`${styles.message} ${styles.theirs} ${styles.typing}`} aria-hidden="true">
                <i />
                <i />
                <i />
              </p>
            )}

            {ready && (
              <div className={styles.proposal} data-proposal="">
                {image && (
                  <Image src={image.url} alt="" width={PROPOSAL_WIDTH} height={image.height} unoptimized />
                )}
                <dl className={image ? "sr-only" : undefined}>
                  <div>
                    <dt>{title}</dt>
                    <dd>{subtitle}</dd>
                  </div>
                  {sections.map(({ label, items }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{items.join(", ")}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>{chat.proposal.contact}</dt>
                    <dd>
                      {name}, {phone}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {!typing && chips.length > 0 && (
              <div className={`${styles.chips} ${chips.some(({ icon }) => icon) ? styles.tiles : ""} ${step === "kind" ? styles.trio : ""}`}>
                {chips.map(({ label, icon }) =>
                  multiple && label !== chat.unsure ? (
                    <button key={label} type="button" aria-pressed={picked.includes(label)} onClick={() => toggle(label)}>
                      {picked.includes(label) ? <Check size={22} /> : icon && <LineIcon name={icon} size={22} />}
                      {label}
                    </button>
                  ) : (
                    <button key={label} type="button" onClick={() => send(label)}>
                      {icon && <LineIcon name={icon} size={22} />}
                      {label}
                    </button>
                  ),
                )}
                {multiple && picked.length > 0 && (
                  <button type="button" className={styles.next} onClick={() => send(picked.join(", "))}>
                    {chat.next}
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            )}
          </div>

          {step === "phone" && (
            <p className={styles.privacy}>
              {chat.privacy.before}{" "}
              <a href="/privacidad/" target="_blank" rel="noopener">
                {chat.privacy.link}
              </a>
              .
            </p>
          )}

          {ready && (
            <div className={styles.actions}>
              {sent && image ? (
                <a
                  key="image"
                  href={image.url}
                  download={image.file.name}
                  className={`btn btn-primary ${styles.submit}`}
                  data-track="lead_submit"
                  data-track-label="chat-imagen"
                  onClick={onShare}
                >
                  {canShare ? chat.proposal.sendImage : chat.proposal.save}
                </a>
              ) : (
                <a
                  key="greeting"
                  href={proposalUrl(answers, Boolean(image))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-primary ${styles.submit}`}
                  data-track="lead_submit"
                  data-track-label="chat"
                  onClick={onSend}
                >
                  <WhatsAppIcon size={22} />
                  {chat.proposal.send}
                </a>
              )}
              <p role="status">{sent || (image && (touch ? chat.proposal.howTouch : chat.proposal.howDesk))}</p>
              <div>
                {sent && image ? (
                  <a href={proposalUrl(answers, true)} target="_blank" rel="noopener noreferrer">
                    {chat.proposal.again}
                  </a>
                ) : (
                  image && (
                    <a href={image.url} download={image.file.name} onClick={onShare}>
                      {chat.proposal.save}
                    </a>
                  )
                )}
                <button type="button" onClick={restart}>
                  {chat.proposal.restart}
                </button>
              </div>
            </div>
          )}

          <form className={styles.composer} onSubmit={onSubmit}>
            <input
              ref={input}
              value={text}
              onChange={(event) => setText(event.target.value)}
              type={step === "phone" ? "tel" : "text"}
              autoComplete={step === "phone" ? "tel-national" : step === "name" ? "name" : "off"}
              placeholder={chat.placeholder}
              aria-label={chat.inputLabel}
              maxLength={500}
              enterKeyHint="send"
            />
            <button type="submit" aria-label={chat.send} disabled={typing || !text.trim()}>
              <ArrowRight size={20} />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
