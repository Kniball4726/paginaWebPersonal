import {
  resolveServiceActionHref,
  type ServiceCategory,
  type ServiceOffering,
} from '../../domain/services';
import { FeatureList } from '../common/FeatureList';
import { SafeLink } from '../common/SafeLink';
import { TechTagList } from '../common/TechTagList';
import styles from './StackBand.module.css';

interface StackBandProps {
  readonly offering: ServiceOffering;
  readonly contactEmail: string;
  readonly onSelectService?: (category: ServiceCategory) => void;
}

export function StackBand({ offering, contactEmail, onSelectService }: StackBandProps) {
  const href = resolveServiceActionHref(contactEmail, offering, Boolean(onSelectService));

  return (
    <article className={styles.band} aria-labelledby="stack-band-heading">
      <div className={styles.copyColumn}>
        <h3 id="stack-band-heading" className={styles.title}>
          {offering.title}
        </h3>
        <p className={styles.summary}>{offering.summary}</p>
        <SafeLink
          className={styles.inquiryLink}
          href={href}
          aria-label={`Consultar sobre ${offering.title}`}
          onClick={onSelectService ? () => onSelectService(offering.category) : undefined}
        >
          Consultar sobre tu stack
        </SafeLink>
      </div>

      <div className={styles.matrixColumn}>
        {offering.stackGroups && offering.stackGroups.length > 0 ? (
          <div className={styles.groupsGrid}>
            {offering.stackGroups.map((group) => (
              <div key={group.label} className={styles.group}>
                <p className={styles.groupLabel}>{group.label}</p>
                <TechTagList items={group.items} />
              </div>
            ))}
          </div>
        ) : (
          <FeatureList items={offering.deliverables} density="compact" />
        )}
      </div>
    </article>
  );
}
