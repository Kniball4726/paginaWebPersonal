import type { SelectableOption } from '../../domain/inquiryForm';
import styles from './OptionChipGroup.module.css';

interface OptionChipGroupProps<T extends string> {
  readonly name: string;
  readonly legend: string;
  readonly options: readonly SelectableOption<T>[];
  readonly value: T;
  readonly onChange: (value: T) => void;
  readonly layout?: 'cards' | 'pills';
}

export function OptionChipGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  layout = 'pills',
}: OptionChipGroupProps<T>) {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={layout === 'cards' ? styles.cardsGrid : styles.pillsGrid}>
        {options.map((option) => {
          const isSelected = option.value === value;
          return (
            <label
              key={option.value}
              className={`${styles.chip} ${isSelected ? styles.selected : ''}`}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={() => onChange(option.value)}
                className={styles.nativeRadio}
              />
              <span className={styles.chipLabel}>{option.label}</span>
              {option.description ? (
                <span className={styles.chipDescription}>{option.description}</span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
