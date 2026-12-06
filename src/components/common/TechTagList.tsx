import styles from './TechTagList.module.css';

interface TechTagListProps {
  readonly items: readonly string[];
  readonly ariaLabel?: string;
}

export function TechTagList({ items, ariaLabel }: TechTagListProps) {
  return (
    <ul className={styles.list} aria-label={ariaLabel}>
      {items.map((item) => (
        <li key={item} className={styles.tag}>
          {item}
        </li>
      ))}
    </ul>
  );
}
