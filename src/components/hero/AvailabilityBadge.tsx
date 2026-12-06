import { getAvailabilityMeta, type AvailabilityStatus } from '../../domain/profile';
import styles from './AvailabilityBadge.module.css';

interface AvailabilityBadgeProps {
  readonly status: AvailabilityStatus;
}

export function AvailabilityBadge({ status }: AvailabilityBadgeProps) {
  const meta = getAvailabilityMeta(status);

  return (
    <p className={`${styles.badge} ${styles[meta.tone]}`}>
      <span className={styles.dot} aria-hidden="true" />
      <span>{meta.label}</span>
    </p>
  );
}
