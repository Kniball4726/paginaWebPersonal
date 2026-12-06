import type { PrimaryCta } from '../../domain/profile';
import type { ThemeMode } from '../../domain/theme';
import { useMobileMenu } from '../../hooks/useMobileMenu';
import { SafeLink } from '../common/SafeLink';
import { ThemeToggle } from '../common/ThemeToggle';
import { MenuIcon } from './MenuIcon';
import { MobileNavDrawer } from './MobileNavDrawer';
import { PRIMARY_NAV_ITEMS } from './navigation';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  readonly brandLabel: string;
  readonly role: string;
  readonly primaryCta: PrimaryCta;
  readonly theme: ThemeMode;
  readonly onToggleTheme: () => void;
  readonly activeSection?: string | null;
}

const MOBILE_NAV_ID = 'mobile-nav-panel';

export function SiteHeader({
  brandLabel,
  role,
  primaryCta,
  theme,
  onToggleTheme,
  activeSection = null,
}: SiteHeaderProps) {
  const { isOpen, toggle, close } = useMobileMenu();

  return (
    <>
      <a className={styles.skipLink} href="#contenido-principal">
        Saltar al contenido principal
      </a>
      <header className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.identity}>
            <a className={styles.brand} href="#inicio" onClick={close}>
              <span className={styles.brandMark} aria-hidden="true" />
              <span>{brandLabel}</span>
            </a>
            <span className={styles.role}>{role}</span>
          </div>

          <div className={styles.controls}>
            <nav className={styles.desktopNav} aria-label="Navegación principal">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <SafeLink
              className={styles.ctaLink}
              href={primaryCta.href}
              external={primaryCta.external}
            >
              Contactar
            </SafeLink>

            <button
              type="button"
              className={styles.menuButton}
              onClick={toggle}
              aria-expanded={isOpen}
              aria-controls={MOBILE_NAV_ID}
              aria-label={isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            >
              <MenuIcon isOpen={isOpen} />
            </button>
          </div>
        </div>

        <MobileNavDrawer
          id={MOBILE_NAV_ID}
          isOpen={isOpen}
          primaryCta={primaryCta}
          activeSection={activeSection}
          onNavigate={close}
        />
      </header>
    </>
  );
}
