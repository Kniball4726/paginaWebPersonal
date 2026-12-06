import { FeatureList } from '../common/FeatureList';
import { SafeLink } from '../common/SafeLink';
import styles from './UpcomingProjectsCard.module.css';

interface UpcomingProjectsCardProps {
  readonly githubHref: string;
  readonly layout?: 'sidebar' | 'banner';
}

const UPCOMING_FOCUS_ITEMS: readonly string[] = [
  'Utilidades de escritorio multiplataforma enfocadas en productividad diaria',
  'Aplicaciones web full-stack con arquitectura modular y pruebas automatizadas',
  'Herramientas de automatización e integraciones a medida de código abierto',
];

export function UpcomingProjectsCard({
  githubHref,
  layout = 'sidebar',
}: UpcomingProjectsCardProps) {
  const isBanner = layout === 'banner';

  return (
    <aside
      className={`${styles.card} ${isBanner ? styles.banner : styles.sidebar}`}
      aria-labelledby="upcoming-projects-heading"
    >
      <div className={styles.body}>
        <span className={styles.badge}>En desarrollo activo</span>
        <h3 id="upcoming-projects-heading" className={styles.title}>
          Más repositorios en construcción
        </h3>
        <p className={styles.description}>
          Actualmente estoy construyendo y documentando nuevos proyectos públicos en mi repositorio
          personal. Puedes seguir el avance en GitHub o escribirme si tienes un desarrollo en mente.
        </p>
      </div>

      <div className={styles.complement}>
        <FeatureList
          items={UPCOMING_FOCUS_ITEMS}
          density="compact"
          className={styles.focusList}
        />

        <div className={styles.footer}>
          <SafeLink className={styles.githubLink} href={githubHref} external>
            Explorar GitHub (@kniball4726)
          </SafeLink>
          <SafeLink className={styles.contactLink} href="#contacto">
            Proponer un proyecto
          </SafeLink>
        </div>
      </div>
    </aside>
  );
}
