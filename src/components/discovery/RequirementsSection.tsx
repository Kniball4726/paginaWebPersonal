import {
  formatRequirementCode,
  type DiscoveryBrief,
  type FunctionalRequirementItem,
} from '../../domain/discoveryBrief';
import {
  NON_FUNCTIONAL_FLAG_OPTIONS,
  REQUIREMENT_PRIORITY_OPTIONS,
  type NonFunctionalFlag,
  type RequirementPriority,
} from '../../domain/discoveryOptions';
import type { DiscoveryTextField } from '../../hooks/useDiscoveryBrief';
import styles from './DiscoverySheet.module.css';

interface RequirementsSectionProps {
  readonly brief: DiscoveryBrief;
  readonly onChangeField: <K extends DiscoveryTextField>(
    field: K,
    value: DiscoveryBrief[K],
  ) => void;
  readonly onAddRequirement: () => void;
  readonly onUpdateRequirement: (
    id: string,
    patch: Partial<Pick<FunctionalRequirementItem, 'description' | 'priority'>>,
  ) => void;
  readonly onRemoveRequirement: (id: string) => void;
  readonly onToggleNonFunctionalFlag: (flag: NonFunctionalFlag) => void;
}

export function RequirementsSection({
  brief,
  onChangeField,
  onAddRequirement,
  onUpdateRequirement,
  onRemoveRequirement,
  onToggleNonFunctionalFlag,
}: RequirementsSectionProps) {
  return (
    <>
      <section className={styles.section} aria-labelledby="discovery-rf-heading">
        <div className={styles.sectionHeader}>
          <h2 id="discovery-rf-heading" className={styles.sectionTitle}>
            <span className={styles.sectionNumber}>04</span>
            Requerimientos Funcionales iniciales (RF)
          </h2>
          <p className={styles.sectionHint}>Qué debe hacer el sistema en esta primera versión.</p>
        </div>

        <div className={styles.rfList}>
          {brief.functionalRequirements.map((item, index) => {
            const code = formatRequirementCode(index);
            return (
              <div key={item.id} className={styles.rfRow}>
                <span className={styles.rfCode}>{code}</span>
                <input
                  type="text"
                  aria-label={`Descripción de ${code}`}
                  className={styles.control}
                  placeholder="Ej. Registrar ingreso y egreso de stock con escaneo de código"
                  value={item.description}
                  onChange={(event) =>
                    onUpdateRequirement(item.id, { description: event.target.value })
                  }
                />
                <select
                  aria-label={`Prioridad de ${code}`}
                  className={styles.control}
                  value={item.priority}
                  onChange={(event) =>
                    onUpdateRequirement(item.id, {
                      priority: event.target.value as RequirementPriority,
                    })
                  }
                >
                  {REQUIREMENT_PRIORITY_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={styles.iconAction}
                  onClick={() => onRemoveRequirement(item.id)}
                  disabled={brief.functionalRequirements.length <= 1}
                  aria-label={`Eliminar ${code}`}
                >
                  Quitar
                </button>
              </div>
            );
          })}
        </div>

        <button type="button" className={styles.addButton} onClick={onAddRequirement}>
          + Agregar requerimiento funcional
        </button>
      </section>

      <section className={styles.section} aria-labelledby="discovery-rnf-heading">
        <div className={styles.sectionHeader}>
          <h2 id="discovery-rnf-heading" className={styles.sectionTitle}>
            <span className={styles.sectionNumber}>05</span>
            Requerimientos No Funcionales iniciales (RNF)
          </h2>
          <p className={styles.sectionHint}>
            Calidad, seguridad, plataforma, rendimiento e integraciones.
          </p>
        </div>

        <div className={styles.checkGrid}>
          {NON_FUNCTIONAL_FLAG_OPTIONS.map((option) => (
            <label key={option.value} className={styles.checkChip}>
              <input
                type="checkbox"
                className={styles.checkInput}
                checked={brief.nonFunctionalFlags.includes(option.value)}
                onChange={() => onToggleNonFunctionalFlag(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>

        <div className={styles.gridThree}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-platform-notes">
              Plataformas y entorno
            </label>
            <textarea
              id="discovery-platform-notes"
              className={`${styles.control} ${styles.textarea}`}
              placeholder="Windows/macOS/Linux, navegadores, red local o nube..."
              value={brief.platformNotes}
              onChange={(event) => onChangeField('platformNotes', event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-performance-notes">
              Rendimiento y volumen
            </label>
            <textarea
              id="discovery-performance-notes"
              className={`${styles.control} ${styles.textarea}`}
              placeholder="Usuarios simultáneos, cantidad de registros, horarios críticos..."
              value={brief.performanceNotes}
              onChange={(event) => onChangeField('performanceNotes', event.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="discovery-stack-notes">
              Seguridad, integraciones y stack
            </label>
            <textarea
              id="discovery-stack-notes"
              className={`${styles.control} ${styles.textarea}`}
              placeholder="APIs externas, Excel/PDF, restricciones tecnológicas..."
              value={brief.securityAndStackNotes}
              onChange={(event) => onChangeField('securityAndStackNotes', event.target.value)}
            />
          </div>
        </div>
      </section>
    </>
  );
}
