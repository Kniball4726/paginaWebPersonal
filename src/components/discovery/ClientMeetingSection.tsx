import type { DiscoveryBrief } from '../../domain/discoveryBrief';
import type { DiscoveryTextField } from '../../hooks/useDiscoveryBrief';
import { MeetingDetailsSection } from './MeetingDetailsSection';
import styles from './DiscoverySheet.module.css';

interface ClientMeetingSectionProps {
  readonly brief: DiscoveryBrief;
  readonly onChangeField: <K extends DiscoveryTextField>(
    field: K,
    value: DiscoveryBrief[K],
  ) => void;
}

export function ClientMeetingSection({ brief, onChangeField }: ClientMeetingSectionProps) {
  return (
    <>
      <MeetingDetailsSection brief={brief} onChangeField={onChangeField} />

      <section className={styles.section} aria-labelledby="discovery-client-heading">
        <div className={styles.sectionHeader}>
          <h2 id="discovery-client-heading" className={styles.sectionTitle}>
            <span className={styles.sectionNumber}>02</span>
            Datos del cliente
          </h2>
        </div>

        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-client-name">
              Nombre completo
            </label>
            <input
              id="discovery-client-name"
              type="text"
              className={styles.control}
              placeholder="Nombre y apellido"
              value={brief.clientName}
              onChange={(event) => onChangeField('clientName', event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-client-role">
              Cargo / rol
            </label>
            <input
              id="discovery-client-role"
              type="text"
              className={styles.control}
              placeholder="Ej. Socio, Gerente de Operaciones"
              value={brief.clientRole}
              onChange={(event) => onChangeField('clientRole', event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-company">
              Empresa u organización
            </label>
            <input
              id="discovery-company"
              type="text"
              className={styles.control}
              placeholder="Razón social o nombre comercial"
              value={brief.companyName}
              onChange={(event) => onChangeField('companyName', event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-client-email">
              Correo electrónico
            </label>
            <input
              id="discovery-client-email"
              type="email"
              className={styles.control}
              placeholder="cliente@empresa.com"
              value={brief.clientEmail}
              onChange={(event) => onChangeField('clientEmail', event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-client-phone">
              Teléfono / WhatsApp
            </label>
            <input
              id="discovery-client-phone"
              type="tel"
              className={styles.control}
              placeholder="+54 9 ..."
              value={brief.clientPhone}
              onChange={(event) => onChangeField('clientPhone', event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-secondary-contact">
              Referente secundario (opcional)
            </label>
            <input
              id="discovery-secondary-contact"
              type="text"
              className={styles.control}
              placeholder="Nombre y contacto de apoyo"
              value={brief.secondaryContact}
              onChange={(event) => onChangeField('secondaryContact', event.target.value)}
            />
          </div>
        </div>
      </section>
    </>
  );
}
