import type { DiscoveryBrief, SignatureBlockData } from '../../domain/discoveryBrief';
import type { DiscoveryTextField } from '../../hooks/useDiscoveryBrief';
import { SignaturePad } from './SignaturePad';
import styles from './DiscoverySheet.module.css';

interface PrototypeSignoffSectionProps {
  readonly brief: DiscoveryBrief;
  readonly resetVersion: number;
  readonly onChangeField: <K extends DiscoveryTextField>(
    field: K,
    value: DiscoveryBrief[K],
  ) => void;
  readonly onUpdateSignature: (
    party: 'clientSignature' | 'developerSignature',
    patch: Partial<SignatureBlockData>,
  ) => void;
}

export function PrototypeSignoffSection({
  brief,
  resetVersion,
  onChangeField,
  onUpdateSignature,
}: PrototypeSignoffSectionProps) {
  return (
    <>
      <section className={styles.section} aria-labelledby="discovery-prototype-heading">
        <div className={styles.sectionHeader}>
          <h2 id="discovery-prototype-heading" className={styles.sectionTitle}>
            <span className={styles.sectionNumber}>06</span>
            Prototipo inicial, plazos e insumos del cliente
          </h2>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="discovery-prototype-scope">
            Alcance acordado para el prototipo inicial
          </label>
          <textarea
            id="discovery-prototype-scope"
            className={`${styles.control} ${styles.textarea}`}
            placeholder="Pantallas, flujos o módulo inicial que se validará en el primer prototipo..."
            value={brief.prototypeScope}
            onChange={(event) => onChangeField('prototypeScope', event.target.value)}
          />
        </div>

        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-timeline">
              Horizonte / fecha objetivo deseada
            </label>
            <input
              id="discovery-timeline"
              type="text"
              className={styles.control}
              placeholder="Ej. Prototipo en 2 semanas · MVP en 6 semanas"
              value={brief.targetTimeline}
              onChange={(event) => onChangeField('targetTimeline', event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-deliverables">
              Insumos que entregará el cliente
            </label>
            <input
              id="discovery-deliverables"
              type="text"
              className={styles.control}
              placeholder="Ej. Planillas ejemplo, logos, accesos de prueba"
              value={brief.clientDeliverables}
              onChange={(event) => onChangeField('clientDeliverables', event.target.value)}
            />
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="discovery-signoff-heading">
        <div className={styles.sectionHeader}>
          <h2 id="discovery-signoff-heading" className={styles.sectionTitle}>
            <span className={styles.sectionNumber}>07</span>
            Aceptación inicial del prototipo y firmas
          </h2>
        </div>

        <div className={styles.clauseBox}>
          <p>
            Las partes dejan constancia de que los requerimientos funcionales (RF), no funcionales
            (RNF) y el enfoque del prototipo inicial registrados en esta acta reflejan lo acordado
            en la reunión de relevamiento y sirven como línea base para la propuesta técnica y el
            diseño del primer prototipo. Cualquier ampliación posterior de alcance se documentará
            como iteración adicional antes de su implementación.
          </p>
        </div>

        <div className={styles.signaturesGrid}>
          <SignaturePad
            idPrefix="sign-client"
            title="Conformidad del Cliente"
            data={brief.clientSignature}
            namePlaceholder={brief.clientName || 'Nombre y apellido del cliente'}
            rolePlaceholder={brief.clientRole || 'DNI o cargo'}
            resetVersion={resetVersion}
            onChange={(patch) => onUpdateSignature('clientSignature', patch)}
          />

          <SignaturePad
            idPrefix="sign-developer"
            title="Responsable Técnico"
            data={brief.developerSignature}
            namePlaceholder="Gregory Rodriguez"
            rolePlaceholder="Desarrollador de Software"
            resetVersion={resetVersion}
            onChange={(patch) => onUpdateSignature('developerSignature', patch)}
          />
        </div>
      </section>
    </>
  );
}
