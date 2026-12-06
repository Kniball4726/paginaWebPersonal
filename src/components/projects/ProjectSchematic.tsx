import type { ProjectVisualVariant } from '../../domain/projects';
import styles from './ProjectSchematic.module.css';

interface ProjectSchematicProps {
  readonly variant: ProjectVisualVariant;
}

export function ProjectSchematic({ variant }: ProjectSchematicProps) {
  return (
    <div className={styles.canvas} aria-hidden="true" data-testid={`project-schematic-${variant}`}>
      <svg className={styles.svg} viewBox="0 0 420 170" fill="none">
        {variant === 'optical-web' ? (
          <>
            <rect x="18" y="16" width="236" height="138" rx="6" className={styles.frame} />
            <line x1="18" y1="38" x2="254" y2="38" className={styles.hairline} />
            <circle cx="34" cy="27" r="2.5" className={styles.accentDot} />
            <circle cx="44" cy="27" r="2.5" className={styles.mutedDot} />
            <circle cx="54" cy="27" r="2.5" className={styles.mutedDot} />

            <rect x="34" y="54" width="84" height="24" rx="3" className={styles.layerAccent} />
            <rect x="34" y="88" width="84" height="22" rx="3" className={styles.layerMuted} />
            <rect x="34" y="118" width="84" height="22" rx="3" className={styles.layerMuted} />

            <line x1="118" y1="66" x2="144" y2="66" className={styles.connector} />
            <line x1="118" y1="99" x2="144" y2="99" className={styles.connector} />
            <line x1="118" y1="129" x2="144" y2="129" className={styles.connector} />
            <line x1="144" y1="66" x2="144" y2="129" className={styles.connector} />
            <line x1="144" y1="98" x2="162" y2="98" className={styles.connectorAccent} />

            <rect x="162" y="54" width="76" height="86" rx="4" className={styles.panel} />
            <line x1="174" y1="74" x2="224" y2="74" className={styles.accentLine} />
            <line x1="174" y1="88" x2="216" y2="88" className={styles.hairline} />
            <line x1="174" y1="100" x2="220" y2="100" className={styles.hairline} />
            <rect x="174" y="114" width="38" height="14" rx="2" className={styles.layerAccent} />

            <circle cx="338" cy="85" r="54" className={styles.orbitSubtle} />
            <ellipse
              cx="338"
              cy="85"
              rx="54"
              ry="24"
              transform="rotate(-22 338 85)"
              className={styles.orbitAccent}
            />
            <ellipse
              cx="338"
              cy="85"
              rx="36"
              ry="54"
              transform="rotate(18 338 85)"
              className={styles.orbitSubtle}
            />
            <polygon points="338,63 356,85 338,107 320,85" className={styles.coreWire} />
            <circle cx="338" cy="85" r="4" className={styles.accentDot} />
            <circle cx="383" cy="65" r="3" className={styles.accentDot} />
            <line x1="254" y1="85" x2="284" y2="85" className={styles.connectorAccent} />
          </>
        ) : null}

        {variant === 'desktop-tool' ? (
          <>
            <rect x="52" y="18" width="316" height="122" rx="6" className={styles.frame} />
            <line x1="52" y1="40" x2="368" y2="40" className={styles.hairline} />
            <line x1="126" y1="40" x2="126" y2="140" className={styles.hairline} />
            <rect x="148" y="58" width="196" height="32" rx="3" className={styles.layerAccent} />
            <rect x="148" y="102" width="92" height="24" rx="3" className={styles.layerMuted} />
            <rect x="252" y="102" width="92" height="24" rx="3" className={styles.layerMuted} />
            <line x1="210" y1="140" x2="210" y2="156" className={styles.connectorAccent} />
            <line x1="168" y1="156" x2="252" y2="156" className={styles.accentLine} />
          </>
        ) : null}

        {variant === 'system-architecture' ? (
          <>
            <rect x="40" y="58" width="76" height="54" rx="4" className={styles.layerMuted} />
            <polygon points="210,36 254,85 210,134 166,85" className={styles.coreWire} />
            <circle cx="210" cy="85" r="5" className={styles.accentDot} />
            <rect x="304" y="34" width="76" height="40" rx="4" className={styles.layerAccent} />
            <rect x="304" y="96" width="76" height="40" rx="4" className={styles.layerMuted} />
            <line x1="116" y1="85" x2="166" y2="85" className={styles.connectorAccent} />
            <line x1="254" y1="85" x2="304" y2="54" className={styles.connector} />
            <line x1="254" y1="85" x2="304" y2="116" className={styles.connector} />
          </>
        ) : null}
      </svg>
    </div>
  );
}
