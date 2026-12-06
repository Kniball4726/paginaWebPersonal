import { getProjectStatusLabel, type ProjectCaseStudy } from '../../domain/projects';
import type { ServiceCategory } from '../../domain/services';
import { SafeLink } from '../common/SafeLink';
import { TechTagList } from '../common/TechTagList';
import { ProjectSchematic } from './ProjectSchematic';
import { ProjectTechnicalDetails } from './ProjectTechnicalDetails';
import styles from './FeaturedProjectCard.module.css';

interface FeaturedProjectCardProps {
  readonly project: ProjectCaseStudy;
  readonly onSelectCategory?: (category: ServiceCategory) => void;
}

export function FeaturedProjectCard({ project, onSelectCategory }: FeaturedProjectCardProps) {
  const statusLabel = getProjectStatusLabel(project.status);

  return (
    <article className={styles.card}>
      <div className={styles.content}>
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

        <TechTagList items={project.stack} ariaLabel={`Tecnologías de ${project.title}`} />

        <ProjectTechnicalDetails
          challenge={project.challenge}
          solution={project.solution}
          highlights={project.highlights}
        />
      </div>

      <div className={styles.actions}>
        {project.repositoryUrl ? (
          <SafeLink
            className={styles.primaryAction}
            href={project.repositoryUrl}
            external
            aria-label={`Ver código de ${project.title} en GitHub`}
          >
            Ver código en GitHub
          </SafeLink>
        ) : null}

        {project.liveUrl ? (
          <SafeLink
            className={styles.secondaryAction}
            href={project.liveUrl}
            external
            aria-label={`Abrir proyecto ${project.title}`}
          >
            Abrir proyecto
          </SafeLink>
        ) : null}

        <SafeLink
          className={styles.secondaryAction}
          href="#contacto"
          aria-label={`Consultar un proyecto similar a ${project.title}`}
          onClick={onSelectCategory ? () => onSelectCategory(project.category) : undefined}
        >
          Quiero algo similar
        </SafeLink>
      </div>
    </article>
  );
}
