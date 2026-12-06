import {
  partitionServiceOfferings,
  type ServiceCategory,
  type ServiceOffering,
} from '../../domain/services';
import { ServiceCard } from './ServiceCard';
import { StackBand } from './StackBand';
import styles from './ServicesSection.module.css';

interface ServicesSectionProps {
  readonly offerings: readonly ServiceOffering[];
  readonly contactEmail: string;
  readonly onSelectService?: (category: ServiceCategory) => void;
}

export function ServicesSection({
  offerings,
  contactEmail,
  onSelectService,
}: ServicesSectionProps) {
  const { coreOfferings, stackOffering } = partitionServiceOfferings(offerings);

  return (
    <section id="servicios" className={styles.section} aria-labelledby="services-heading">
      <div className={styles.header}>
        <h2 id="services-heading" className={styles.heading}>
          Qué puedo desarrollar para tu proyecto
        </h2>
        <p className={styles.intro}>
          Desde plataformas web hasta herramientas de escritorio y sistemas a medida. Si ya tienes
          un stack definido me integro directamente; si estás empezando, elegimos juntos la
          arquitectura más sostenible.
        </p>
      </div>

      <div className={styles.grid}>
        {coreOfferings.map((offering) => (
          <ServiceCard
            key={offering.id}
            offering={offering}
            contactEmail={contactEmail}
            onSelectService={onSelectService}
          />
        ))}
      </div>

      {stackOffering ? (
        <StackBand
          offering={stackOffering}
          contactEmail={contactEmail}
          onSelectService={onSelectService}
        />
      ) : null}
    </section>
  );
}
