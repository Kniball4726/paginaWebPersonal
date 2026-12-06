import type { DiscoveryBrief } from '../../domain/discoveryBrief';
import { SOLUTION_KIND_OPTIONS, type SolutionKind } from '../../domain/discoveryOptions';
import type { DiscoveryTextField } from '../../hooks/useDiscoveryBrief';
import styles from './DiscoverySheet.module.css';

interface ScopeVisionSectionProps {
  readonly brief: DiscoveryBrief;
  readonly onChangeField: <K extends DiscoveryTextField>(
    field: K,
    value: DiscoveryBrief[K],
  ) => void;
  readonly onToggleSolutionKind: (kind: SolutionKind) => void;
}

export function ScopeVisionSection({
  brief,
  onChangeField,
  onToggleSolutionKind,
}: ScopeVisionSectionProps) {
  return (
    <section className={styles.section} aria-labelledby="discovery-scope-heading">
      <div className={styles.sectionHeader}>
        <h2 id="discovery-scope-heading" className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>03</span>
          Visión del proyecto y alcance inicial
        </h2>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="discovery-project-name">
          Nombre tentativo del proyecto
        </label>
        <input
          id="discovery-project-name"
          type="text"
          className={styles.control}
          placeholder="Ej. Sistema de gestión de pedidos y stock"
          value={brief.projectName}
          onChange={(event) => onChangeField('projectName', event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <span className={styles.label}>Tipo de solución requerida</span>
        <div className={styles.checkGrid}>
          {SOLUTION_KIND_OPTIONS.map((option) => (
            <label key={option.value} className={styles.checkChip}>
              <input
                type="checkbox"
                className={styles.checkInput}
                checked={brief.solutionKinds.includes(option.value)}
                onChange={() => onToggleSolutionKind(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.gridTwo}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="discovery-problem">
            Problema actual a resolver
          </label>
          <textarea
            id="discovery-problem"
            className={`${styles.control} ${styles.textarea}`}
            placeholder="Qué proceso falla hoy, cuellos de botella o tareas manuales..."
            value={brief.currentProblem}
            onChange={(event) => onChangeField('currentProblem', event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="discovery-objective">
            Objetivo principal y resultado esperado
          </label>
          <textarea
            id="discovery-objective"
            className={`${styles.control} ${styles.textarea}`}
            placeholder="Qué debe lograr el software una vez puesto en marcha..."
            value={brief.mainObjective}
            onChange={(event) => onChangeField('mainObjective', event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="discovery-users">
            Usuarios y roles previstos
          </label>
          <textarea
            id="discovery-users"
            className={`${styles.control} ${styles.textarea}`}
            placeholder="Ej. Administradores, operarios de depósito, clientes externos..."
            value={brief.targetUsers}
            onChange={(event) => onChangeField('targetUsers', event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="discovery-out-of-scope">
            Fuera de alcance en esta primera fase
          </label>
          <textarea
            id="discovery-out-of-scope"
            className={`${styles.control} ${styles.textarea}`}
            placeholder="Funcionalidades que se dejan explícitamente para etapas futuras..."
            value={brief.outOfScope}
            onChange={(event) => onChangeField('outOfScope', event.target.value)}
          />
        </div>
      </div>
    </section>
  );
}
