import styles from './OrbitalCrest.module.css';

export function OrbitalCrest() {
  return (
    <svg
      className={styles.graphic}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="50" className={styles.ringOuter} />
      <ellipse
        cx="60"
        cy="60"
        rx="50"
        ry="22"
        transform="rotate(-24 60 60)"
        className={styles.ringOrbit}
      />
      <ellipse
        cx="60"
        cy="60"
        rx="34"
        ry="50"
        transform="rotate(18 60 60)"
        className={styles.ringSubtle}
      />
      <line x1="10" y1="60" x2="110" y2="60" className={styles.axis} />
      <circle cx="60" cy="60" r="4.5" className={styles.coreNode} />
      <circle cx="101" cy="42" r="3" className={styles.satelliteNode} />
    </svg>
  );
}
