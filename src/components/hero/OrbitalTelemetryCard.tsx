import { buildMailtoHref } from '../../domain/links';
import type { HighlightFact } from '../../domain/profile';
import { getThemeDisplayLabel, type ThemeMode } from '../../domain/theme';
import { useArgentinaClock } from '../../hooks/useArgentinaClock';
import { SafeLink } from '../common/SafeLink';
import { OrbitalCrest } from './OrbitalCrest';
import styles from './OrbitalTelemetryCard.module.css';

interface OrbitalTelemetryCardProps {
  readonly facts: readonly HighlightFact[];
  readonly contactEmail: string;
  readonly theme: ThemeMode;
}

export function OrbitalTelemetryCard({
  facts,
  contactEmail,
  theme,
}: OrbitalTelemetryCardProps) {
  const argentinaTime = useArgentinaClock();
  const modeLabel = getThemeDisplayLabel(theme);

  return (
    <aside className={styles.card} aria-label="Resumen profesional">
      <div className={styles.visualHeader}>
        <div className={styles.clockBlock}>
          <p className={styles.clockCaption}>Hora local en Argentina</p>
          <p className={styles.clockReading}>
            <time dateTime={argentinaTime}>{argentinaTime}</time>
            <span className={styles.timezone}>GMT-3</span>
          </p>
          <p className={styles.modeStatus}>{modeLabel}</p>
        </div>

        <OrbitalCrest />
      </div>

      <dl className={styles.list}>
        {facts.map((fact) => (
          <div className={styles.item} key={fact.label}>
            <dt className={styles.term}>{fact.label}</dt>
            <dd className={styles.value}>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.directBlock}>
        <span className={styles.directLabel}>Contacto directo</span>
        <SafeLink
          className={styles.directEmail}
          href={buildMailtoHref(contactEmail)}
          aria-label={`Enviar correo a ${contactEmail}`}
        >
          {contactEmail}
        </SafeLink>
      </div>
    </aside>
  );
}
