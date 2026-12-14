import type { CSSProperties } from "react";
import { serviceDemos, services, type Service } from "@/data/content";
import { chat } from "@/data/chat";
import { chatLink } from "@/lib/chat";
import { ArrowRight, Check } from "@/components/ui/Icons";
import styles from "./Services.module.css";

/** Miniatura animada de cada servicio: se arma una sola vez al aparecer la tarjeta. */
function Mock({ kind }: { kind: Service["key"] }) {
  const demo = serviceDemos;
  if (kind === "W") {
    return (
      <div className={`${styles.mock} ${styles.mockWeb}`} aria-hidden="true">
        <div className={styles.window}>
          <p className={styles.bar}>
            <i />
            <i />
            <i />
            <span>
              <em>{demo.web.url}</em>
            </span>
          </p>
          <div className={styles.page}>
            <b>{demo.web.title}</b>
            <span className={styles.hero} />
            <p className={styles.tiles}>
              {demo.web.products.map((name, index) => (
                <span key={name} style={{ "--k": index } as CSSProperties}>
                  {name}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "A") {
    return (
      <div className={`${styles.mock} ${styles.mockChat}`} aria-hidden="true">
        <p className={styles.mine}>{demo.agent.ask}</p>
        <div className={styles.reply}>
          <p className={styles.typing}>
            <i />
            <i />
            <i />
          </p>
          <p className={styles.theirs}>{demo.agent.reply}</p>
        </div>
      </div>
    );
  }
  if (kind === "S") {
    return (
      <div className={`${styles.mock} ${styles.mockBooking}`} aria-hidden="true">
        <p className={styles.dayHead}>
          <b>{demo.booking.day}</b>
        </p>
        <p className={styles.week}>
          {demo.booking.weekdays.map((day, index) => (
            <span key={`${day}-${index}`}>{day}</span>
          ))}
        </p>
        <p className={styles.days}>
          {Array.from({ length: 14 }, (_, index) => (
            <i key={index} data-on={index === 9 ? "" : undefined} />
          ))}
        </p>
        <p className={styles.slot}>
          <Check size={13} />
          {demo.booking.slot}
        </p>
      </div>
    );
  }
  return (
    <div className={`${styles.mock} ${styles.mockApp}`} aria-hidden="true">
      <div className={styles.notice}>
        <span className={styles.noticeIcon}>
          <Check size={14} />
        </span>
        <span>
          <b>{demo.app.title}</b>
          {demo.app.text}
        </span>
      </div>
      <span className={styles.accept}>{demo.app.button}</span>
    </div>
  );
}

/** Los cuatro servicios: cada tarjeta muestra, en miniatura, lo que hace. */
export function Services() {
  return (
    <section id="servicios" className="section" aria-labelledby="servicios-title">
      <div className="container">
        <header className="section-head">
          <h2 id="servicios-title" className="section-title" data-reveal="mask">
            {services.title} <span className="hl">{services.titleHighlight}</span>
          </h2>
          {services.aside && (
            <p className="section-aside" data-reveal="">
              {services.aside}
            </p>
          )}
        </header>

        <ul className={styles.grid}>
          {services.items.map((item, i) => (
            <li key={item.key} className={styles.card} data-reveal="" style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}>
              <kbd className={styles.key} aria-hidden="true" style={{ "--n": i } as CSSProperties}>
                {item.key}
              </kbd>
              <Mock kind={item.key} />
              <h3 className={styles.name}>{item.name}</h3>
              <p className={styles.desc}>{item.description}</p>
              <ul className={styles.tags}>
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a
                {...chatLink({ say: chat.say.service(item.name), answers: { services: [item.name] } }, { type: "service", service: item.name })}
                className={styles.ask}
                data-track="chat_open"
                data-track-label={`servicio-${item.key}`}
              >
                {services.cta}
                <span className={styles.askIcon}>
                  <ArrowRight size={16} />
                </span>
                <span className="sr-only">sobre {item.name} {chat.opens}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
