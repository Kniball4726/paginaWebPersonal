import type { ServiceCategory } from '../../domain/services';
import styles from './ServiceIcon.module.css';

interface ServiceIconProps {
  readonly category: ServiceCategory;
}

export function ServiceIcon({ category }: ServiceIconProps) {
  return (
    <span className={styles.frame} aria-hidden="true" data-testid={`service-icon-${category}`}>
      <svg className={styles.svg} viewBox="0 0 36 36" fill="none">
        {category === 'web' ? (
          <>
            <rect x="3.5" y="5.5" width="29" height="25" rx="2.5" className={styles.strokeMuted} />
            <line x1="3.5" y1="11.5" x2="32.5" y2="11.5" className={styles.strokeMuted} />
            <line x1="13" y1="11.5" x2="13" y2="30.5" className={styles.strokeSubtle} />
            <circle cx="7.5" cy="8.5" r="1" className={styles.dotAccent} />
            <circle cx="11" cy="8.5" r="1" className={styles.dotMuted} />
            <rect x="16.5" y="15.5" width="12.5" height="6" rx="1" className={styles.strokeAccent} />
            <line x1="16.5" y1="25" x2="25.5" y2="25" className={styles.strokeSubtle} />
            <line x1="6.5" y1="16" x2="10" y2="16" className={styles.strokeSubtle} />
            <line x1="6.5" y1="20" x2="10" y2="20" className={styles.strokeSubtle} />
          </>
        ) : null}

        {category === 'desktop' ? (
          <>
            <rect x="4" y="4.5" width="28" height="21" rx="2.5" className={styles.strokeMuted} />
            <line x1="4" y1="9.5" x2="32" y2="9.5" className={styles.strokeSubtle} />
            <rect x="7.5" y="12.5" width="7" height="9.5" rx="1" className={styles.strokeSubtle} />
            <path d="M17.5 14h10.5M17.5 18h7.5M17.5 21.5h9" className={styles.strokeAccent} />
            <line x1="18" y1="25.5" x2="18" y2="30.5" className={styles.strokeMuted} />
            <line x1="12.5" y1="30.5" x2="23.5" y2="30.5" className={styles.strokeAccent} />
            <circle cx="7.5" cy="7" r="0.9" className={styles.dotAccent} />
          </>
        ) : null}

        {category === 'custom' ? (
          <>
            <line x1="9" y1="9" x2="15" y2="15" className={styles.strokeSubtle} />
            <line x1="27" y1="9" x2="21" y2="15" className={styles.strokeSubtle} />
            <line x1="9" y1="27" x2="15" y2="21" className={styles.strokeSubtle} />
            <line x1="27" y1="27" x2="21" y2="21" className={styles.strokeSubtle} />
            <polygon points="18,11 25,18 18,25 11,18" className={styles.strokeAccent} />
            <circle cx="18" cy="18" r="2" className={styles.dotAccent} />
            <rect x="5" y="5" width="5" height="5" rx="1" className={styles.strokeMuted} />
            <rect x="26" y="5" width="5" height="5" rx="1" className={styles.strokeMuted} />
            <rect x="5" y="26" width="5" height="5" rx="1" className={styles.strokeMuted} />
            <rect x="26" y="26" width="5" height="5" rx="1" className={styles.strokeMuted} />
          </>
        ) : null}

        {category === 'stack' ? (
          <>
            <polygon points="18,6 30,12 18,18 6,12" className={styles.strokeAccent} />
            <polyline points="6,18 18,24 30,18" className={styles.strokeMuted} />
            <polyline points="6,24 18,30 30,24" className={styles.strokeSubtle} />
            <circle cx="18" cy="12" r="1.5" className={styles.dotAccent} />
          </>
        ) : null}
      </svg>
    </span>
  );
}
