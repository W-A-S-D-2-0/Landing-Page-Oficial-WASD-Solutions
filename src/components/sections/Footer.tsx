import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { footer, services } from "@/data/content";
import { isPlaceholder, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { ArrowRight, FacebookIcon, InstagramIcon, LinkedInIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { FooterMark } from "@/components/ui/FooterMark";
import styles from "./Footer.module.css";

const SOCIAL_ICONS: Record<string, ReactNode> = {
  Instagram: <InstagramIcon size={20} />,
  Facebook: <FacebookIcon size={19} />,
  TikTok: <TikTokIcon size={19} />,
  LinkedIn: <LinkedInIcon size={18} />,
};

/**
 * Pie de página: la marca con las teclas W, A, S y D, Contacto (WhatsApp y
 * redes en píldoras) y Legal, y una franja final con «Hecho en Lima» y «Volver arriba». Sin repetir
 * el menú del header ni el WhatsApp. Las redes sin enlace real
 * no se muestran, salvo las marcadas como «muy pronto».
 */
export function Footer() {
  const year = new Date().getFullYear();
  const socials = site.social.filter((s) => !isPlaceholder(s.href) || ("soon" in s && s.soon));

  return (
    <footer className={`${styles.footer} on-deep`}>
      <FooterMark />
      <div className={`container ${styles.content}`}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <p className={styles.brand}>
              <Logo width={160} />
            </p>
            <p className={styles.phrase}>{footer.phrase}</p>

            {/* Teclas W, A, S y D (las de los servicios) como adorno; se presionan solas, despacio */}
            <p className={styles.keys} aria-hidden="true">
              {services.items.map((item, index) => (
                <kbd key={item.key} style={{ "--n": index } as CSSProperties}>
                  {item.key}
                </kbd>
              ))}
            </p>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>{footer.columns.contact}</p>
            <ul className={styles.pills}>
              <li>
                <a
                  href={whatsappUrl({ type: "general" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.pill}
                  data-track="whatsapp_click"
                  data-track-label="footer"
                >
                  <span className={styles.pillIcon}>
                    <WhatsAppIcon size={18} />
                  </span>
                  {isPlaceholder(site.contact.whatsappDisplay) ? "WhatsApp" : site.contact.whatsappDisplay}
                  <span className="sr-only">(se abre WhatsApp)</span>
                </a>
              </li>
              {!isPlaceholder(site.contact.email) && (
                <li>
                  <a href={`mailto:${site.contact.email}`} className={styles.pill}>
                    {site.contact.email}
                  </a>
                </li>
              )}
              {socials.map((s) =>
                isPlaceholder(s.href) ? (
                  <li key={s.label}>
                    <span className={`${styles.pill} ${styles.soon}`}>
                      <span className={styles.pillIcon}>{SOCIAL_ICONS[s.label]}</span>
                      {s.label}
                      <em>{footer.soon}</em>
                    </span>
                  </li>
                ) : (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.pill}>
                      <span className={styles.pillIcon}>{SOCIAL_ICONS[s.label]}</span>
                      {s.label}
                      <span className="sr-only">(se abre en otra pestaña)</span>
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <nav aria-label="Legal" className={styles.col}>
            <p className={styles.colTitle}>{footer.columns.legal}</p>
            <ul>
              {footer.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
              {!isPlaceholder(site.legal.complaintsBookUrl) && (
                <li>
                  <a href={site.legal.complaintsBookUrl} className={styles.complaints}>
                    {footer.complaintsBook}
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {isPlaceholder(site.legal.businessName) ? site.name : site.legal.businessName}
            {!isPlaceholder(site.legal.ruc) && ` · RUC ${site.legal.ruc}`}. {footer.rights}
          </p>
          <p className={styles.made}>{footer.madeIn}</p>
          <a href="#inicio" className={styles.top2}>
            {footer.backToTop}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

    </footer>
  );
}
