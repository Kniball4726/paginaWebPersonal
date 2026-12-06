import styles from './FeatureList.module.css';

interface FeatureListProps {
  readonly items: readonly string[];
  readonly density?: 'default' | 'compact';
  readonly className?: string;
}

export function FeatureList({
  items,
  density = 'default',
  className,
}: FeatureListProps) {
  const listClassName = [styles.list, styles[density], className].filter(Boolean).join(' ');

  return (
    <ul className={listClassName}>
      {items.map((item) => (
        <li className={styles.item} key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
