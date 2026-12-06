import type { MouseEvent } from 'react';
import type { SocialLink } from '../../domain/profile';
import { DISCOVERY_VIEW_HREF } from '../../domain/viewRoute';
import { SafeLink } from '../common/SafeLink';
import styles from './SiteFooter.module.css';

interface SiteFooterProps {
  readonly ownerName: string;
  readonly socialLinks: readonly SocialLink[];
  readonly onOpenDiscovery?: () => void;
  readonly year?: number;
}

export function SiteFooter({
  ownerName,
  socialLinks,
  onOpenDiscovery,
  year = new Date().getFullYear(),
}: SiteFooterProps) {
  const handleOpenDiscovery = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onOpenDiscovery) {
      return;
    }
    event.preventDefault();
    onOpenDiscovery();
  };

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
            <li>
              <a
                className={styles.link}
                href={DISCOVERY_VIEW_HREF}
                onClick={handleOpenDiscovery}
              >
                Acta presencial
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
