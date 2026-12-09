import Link from "next/link";
import { footer } from "@/data/content";
import { isPlaceholder, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";
import styles from "./Footer.module.css";

/** Footer con logo, contacto, legales y Libro de Reclamaciones. */
export function Footer() {
  const year = new Date().getFullYear();
  const socials = site.social.filter((s) => !isPlaceholder(s.href));

  return (
    <footer className={`${styles.footer} on-deep`}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <p className={styles.brand}>
              <Logo width={160} />
            </p>
            <p className={styles.phrase}>{footer.phrase}</p>
          </div>

          <nav aria-label="Sitio" className={styles.col}>
            <p className={styles.colTitle}>{footer.columns.site}</p>
            <ul>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/#diagnostico">{footer.demoLink}</Link>
              </li>
            </ul>
          </nav>

          <div className={styles.col}>
            <p className={styles.colTitle}>{footer.columns.contact}</p>
            <ul>
              <li>
                <a href={whatsappUrl({ type: "general" })} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="footer">
                  WhatsApp
                  {!isPlaceholder(site.contact.whatsappDisplay) && ` ${site.contact.whatsappDisplay}`}
                </a>
              </li>
              {!isPlaceholder(site.contact.email) && (
                <li>
                  <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                </li>
              )}
              <li>{site.contact.city}</li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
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
        </div>
      </div>
    </footer>
  );
}
