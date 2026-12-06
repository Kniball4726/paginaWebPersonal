import type { FreelancerProfile } from '../../domain/profile';
import type { ThemeMode } from '../../domain/theme';
import type { ClipboardWriter } from '../../services/clipboard';
import { AvailabilityBadge } from './AvailabilityBadge';
import { HeroActions } from './HeroActions';
import { OrbitalTelemetryCard } from './OrbitalTelemetryCard';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  readonly profile: FreelancerProfile;
  readonly theme: ThemeMode;
  readonly clipboard?: ClipboardWriter;
}

export function HeroSection({ profile, theme, clipboard }: HeroSectionProps) {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.grid}>
        <div className={styles.primaryColumn}>
          <AvailabilityBadge status={profile.availability} />

          <h1 id="hero-heading" className={styles.headline}>
            {profile.headline}
          </h1>

          <p className={styles.subheadline}>{profile.subheadline}</p>

          <HeroActions
            primaryCta={profile.primaryCta}
            contactEmail={profile.contactEmail}
            clipboard={clipboard}
          />
        </div>

        <div className={styles.asideColumn}>
          <OrbitalTelemetryCard
            facts={profile.facts}
            contactEmail={profile.contactEmail}
            theme={theme}
          />
        </div>
      </div>
    </section>
  );
}
