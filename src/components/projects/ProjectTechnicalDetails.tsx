import { FeatureList } from '../common/FeatureList';
import styles from './ProjectTechnicalDetails.module.css';

interface ProjectTechnicalDetailsProps {
  readonly challenge: string;
  readonly solution: string;
  readonly highlights: readonly string[];
}

export function ProjectTechnicalDetails({
  challenge,
  solution,
  highlights,
}: ProjectTechnicalDetailsProps) {
  return (
    <details className={styles.details}>
      <summary className={styles.summary}>
        <span>Ver arquitectura y detalles</span>
        <span className={styles.chevron} aria-hidden="true">
          +
        </span>
      </summary>

      <div className={styles.body}>
        <div className={styles.caseGrid}>
          <div className={styles.caseBlock}>
            <p className={styles.caseLabel}>Desafío</p>
            <p className={styles.caseText}>{challenge}</p>
          </div>
          <div className={styles.caseBlock}>
            <p className={styles.caseLabel}>Solución</p>
            <p className={styles.caseText}>{solution}</p>
          </div>
        </div>

        <FeatureList items={highlights} density="compact" className={styles.highlights} />
      </div>
    </details>
  );
}
