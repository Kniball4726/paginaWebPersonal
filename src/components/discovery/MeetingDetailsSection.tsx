import type { DiscoveryBrief } from '../../domain/discoveryBrief';
import { MEETING_MODALITY_OPTIONS, type MeetingModality } from '../../domain/discoveryOptions';
import type { DiscoveryTextField } from '../../hooks/useDiscoveryBrief';
import styles from './DiscoverySheet.module.css';

interface MeetingDetailsSectionProps {
  readonly brief: DiscoveryBrief;
  readonly onChangeField: <K extends DiscoveryTextField>(
    field: K,
    value: DiscoveryBrief[K],
  ) => void;
}

export function MeetingDetailsSection({ brief, onChangeField }: MeetingDetailsSectionProps) {
  return (
    <section className={styles.section} aria-labelledby="discovery-meeting-heading">
      <div className={styles.sectionHeader}>
        <h2 id="discovery-meeting-heading" className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>01</span>
          Datos de la reunión
        </h2>
      </div>

      <div className={styles.gridThree}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="acta-code">
            Código de acta
          </label>
          <input
            id="acta-code"
            type="text"
            className={styles.control}
            value={brief.actaCode}
            onChange={(event) => onChangeField('actaCode', event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="meeting-date">
            Fecha
          </label>
          <input
            id="meeting-date"
            type="date"
            className={styles.control}
            value={brief.meetingDate}
            onChange={(event) => onChangeField('meetingDate', event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="meeting-modality">
            Modalidad
          </label>
          <select
            id="meeting-modality"
            className={styles.control}
            value={brief.modality}
            onChange={(event) => onChangeField('modality', event.target.value as MeetingModality)}
          >
            {MEETING_MODALITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="meeting-location">
          Lugar / ciudad de reunión
        </label>
        <input
          id="meeting-location"
          type="text"
          className={styles.control}
          placeholder="Ej. Oficina del cliente, Buenos Aires"
          value={brief.meetingLocation}
          onChange={(event) => onChangeField('meetingLocation', event.target.value)}
        />
      </div>
    </section>
  );
}
