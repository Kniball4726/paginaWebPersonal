import type { ReactNode } from 'react';
import styles from './FormField.module.css';

interface FormFieldProps {
  readonly id: string;
  readonly label: string;
  readonly required?: boolean;
  readonly hintText?: string;
  readonly error?: string;
  readonly children: ReactNode;
}

export function getFieldDescribedBy(
  id: string,
  hasHint: boolean,
  hasError: boolean,
): string | undefined {
  const ids: string[] = [];
  if (hasHint) {
    ids.push(`${id}-hint`);
  }
  if (hasError) {
    ids.push(`${id}-error`);
  }
  return ids.length > 0 ? ids.join(' ') : undefined;
}

export function FormField({
  id,
  label,
  required = false,
  hintText,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        <span>{label}</span>
        {!required ? <span className={styles.optional}>(opcional)</span> : null}
      </label>

      {hintText ? (
        <p id={`${id}-hint`} className={styles.hint}>
          {hintText}
        </p>
      ) : null}

      {children}

      {error ? (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
