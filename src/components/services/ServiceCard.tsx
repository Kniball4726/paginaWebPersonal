import {
  resolveServiceActionHref,
  type ServiceCategory,
  type ServiceOffering,
} from '../../domain/services';
import { FeatureList } from '../common/FeatureList';
import { SafeLink } from '../common/SafeLink';
import { ServiceIcon } from './ServiceIcon';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  readonly offering: ServiceOffering;
  readonly contactEmail: string;
  readonly onSelectService?: (category: ServiceCategory) => void;
}

export function ServiceCard({
  offering,
  contactEmail,
  onSelectService,
}: ServiceCardProps) {
  const href = resolveServiceActionHref(contactEmail, offering, Boolean(onSelectService));

  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <div className={styles.header}>
          <ServiceIcon category={offering.category} />
          <h3 className={styles.title}>{offering.title}</h3>
        </div>
        <p className={styles.summary}>{offering.summary}</p>
        <FeatureList
          items={offering.deliverables}
          density="compact"
          className={styles.deliverables}
        />
      </div>

      <div className={styles.footer}>
        <SafeLink
          className={styles.inquiryLink}
          href={href}
          aria-label={`Consultar sobre ${offering.title}`}
          onClick={onSelectService ? () => onSelectService(offering.category) : undefined}
        >
          Consultar sobre este desarrollo
        </SafeLink>
      </div>
    </article>
  );
}
