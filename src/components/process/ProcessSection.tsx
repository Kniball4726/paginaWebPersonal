import type { ProcessStep } from '../../domain/process';
import { SafeLink } from '../common/SafeLink';
import styles from './ProcessSection.module.css';

interface ProcessSectionProps {
  readonly steps: readonly ProcessStep[];
  readonly githubHref?: string;
}

export function ProcessSection({ steps, githubHref }: ProcessSectionProps) {
  return (
    <section id="proceso" className={styles.section} aria-labelledby="process-heading">
      <div className={styles.header}>
        <div className={styles.headerCopy}>
          <h2 id="process-heading" className={styles.heading}>
            Qué ocurre después de escribirme
          </h2>
          <p className={styles.intro}>
            Un proceso directo y transparente para pasar de tu idea o requerimiento a software
            funcionando en producción.
          </p>
        </div>

        {githubHref ? (
          <SafeLink className={styles.githubLink} href={githubHref} external>
            Ver repositorios en GitHub
          </SafeLink>
        ) : null}
      </div>

      <ol className={styles.timeline}>
        {steps.map((step) => (
          <li key={step.number} className={styles.step}>
            <div className={styles.rail}>
              <span className={styles.node}>{step.number}</span>
              <span className={styles.connector} aria-hidden="true" />
            </div>
            <div className={styles.stepBody}>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.description}>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
