import type { SocialLink } from '../../domain/profile';
import { SafeLink } from '../common/SafeLink';
import styles from './SiteFooter.module.css';

interface SiteFooterProps {
  readonly ownerName: string;
  readonly socialLinks: readonly SocialLink[];
  readonly year?: number;
}

export function SiteFooter({
  ownerName,
  socialLinks,
  year = new Date().getFullYear(),
}: SiteFooterProps) {
  return (
    <footer id="canales" className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copyright}>
          © {year} {ownerName}. Todos los derechos reservados.
        </p>

        <nav aria-label="Canales de contacto">
          <ul className={styles.links}>
            {socialLinks.map((link) => (
              <li key={link.id}>
                <SafeLink
                  className={styles.link}
                  href={link.href}
                  external={link.external}
                >
                  {link.label}
                </SafeLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
