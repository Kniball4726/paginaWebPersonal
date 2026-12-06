import type { PrimaryCta } from '../../domain/profile';
import { SafeLink } from '../common/SafeLink';
import { PRIMARY_NAV_ITEMS } from './navigation';
import styles from './MobileNavDrawer.module.css';

interface MobileNavDrawerProps {
  readonly id: string;
  readonly isOpen: boolean;
  readonly primaryCta: PrimaryCta;
  readonly activeSection?: string | null;
  readonly onNavigate: () => void;
}

export function MobileNavDrawer({
  id,
  isOpen,
  primaryCta,
  activeSection = null,
  onNavigate,
}: MobileNavDrawerProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <nav id={id} className={styles.drawer} aria-label="Navegación móvil">
      <div className={styles.inner}>
        {PRIMARY_NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.href}
              className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
              href={item.href}
              aria-current={isActive ? 'location' : undefined}
              onClick={onNavigate}
            >
              {item.label}
            </a>
          );
        })}
        <SafeLink
          className={styles.cta}
          href={primaryCta.href}
          external={primaryCta.external}
          onClick={onNavigate}
        >
          Contactar
        </SafeLink>
      </div>
    </nav>
  );
}
