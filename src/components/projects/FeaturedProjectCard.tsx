import { getProjectStatusLabel, type ProjectCaseStudy } from '../../domain/projects';
import type { ServiceCategory } from '../../domain/services';
import { FeatureList } from '../common/FeatureList';
import { SafeLink } from '../common/SafeLink';
import { TechTagList } from '../common/TechTagList';
import { ProjectSchematic } from './ProjectSchematic';
import styles from './FeaturedProjectCard.module.css';

interface FeaturedProjectCardProps {
  readonly project: ProjectCaseStudy;
  readonly onSelectCategory?: (category: ServiceCategory) => void;
}

export function FeaturedProjectCard({ project, onSelectCategory }: FeaturedProjectCardProps) {
  const statusLabel = getProjectStatusLabel(project.status);

  return (
    <article className={styles.card}>
      <ProjectSchematic variant={project.visualVariant} />

      <div className={styles.metaRow}>
        <span className={`${styles.statusBadge} ${styles[project.status]}`}>
          <span className={styles.statusDot} aria-hidden="true" />
          {statusLabel}
        </span>
        <span className={styles.year}>{project.year}</span>
      </div>

      <div className={styles.copy}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
      </div>

      <div className={styles.caseGrid}>
        <div className={styles.caseBlock}>
          <p className={styles.caseLabel}>Desafío</p>
          <p className={styles.caseText}>{project.challenge}</p>
        </div>
        <div className={styles.caseBlock}>
          <p className={styles.caseLabel}>Solución</p>
          <p className={styles.caseText}>{project.solution}</p>
        </div>
      </div>

      <FeatureList items={project.highlights} density="compact" className={styles.highlights} />

      <TechTagList items={project.stack} ariaLabel={`Tecnologías de ${project.title}`} />

      <div className={styles.actions}>
        {project.repositoryUrl ? (
          <SafeLink className={styles.primaryAction} href={project.repositoryUrl} external>
            Ver código en GitHub
          </SafeLink>
        ) : null}

        {project.liveUrl ? (
          <SafeLink className={styles.secondaryAction} href={project.liveUrl} external>
            Abrir proyecto
          </SafeLink>
        ) : null}

        <SafeLink
          className={styles.secondaryAction}
          href="#contacto"
          onClick={onSelectCategory ? () => onSelectCategory(project.category) : undefined}
        >
          Quiero algo similar
        </SafeLink>
      </div>
    </article>
  );
}
