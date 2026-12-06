import type { ProjectCaseStudy } from '../../domain/projects';
import type { ServiceCategory } from '../../domain/services';
import { FeaturedProjectCard } from './FeaturedProjectCard';
import { UpcomingProjectsCard } from './UpcomingProjectsCard';
import styles from './ProjectsSection.module.css';

interface ProjectsSectionProps {
  readonly projects: readonly ProjectCaseStudy[];
  readonly githubHref: string;
  readonly onSelectCategory?: (category: ServiceCategory) => void;
}

export function ProjectsSection({
  projects,
  githubHref,
  onSelectCategory,
}: ProjectsSectionProps) {
  const isSingleFeatured = projects.length === 1;

  return (
    <section id="proyectos" className={styles.section} aria-labelledby="projects-heading">
      <div className={styles.header}>
        <h2 id="projects-heading" className={styles.heading}>
          Trabajo destacado y repositorio personal
        </h2>
        <p className={styles.intro}>
          Enfoque real en código verificable, arquitectura modular y detalles de rendimiento. Aquí
          voy publicando proyectos reales a medida que salen a producción.
        </p>
      </div>

      <div className={isSingleFeatured ? styles.asymmetricGrid : styles.catalogGrid}>
        {projects.map((project) => (
          <FeaturedProjectCard
            key={project.id}
            project={project}
            onSelectCategory={onSelectCategory}
          />
        ))}
        <UpcomingProjectsCard githubHref={githubHref} />
      </div>
    </section>
  );
}
