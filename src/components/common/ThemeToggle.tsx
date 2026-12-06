import { getThemeToggleMeta, type ThemeMode } from '../../domain/theme';
import { MoonIcon, SunIcon } from './ThemeIcons';
import styles from './ThemeToggle.module.css';

interface ThemeToggleProps {
  readonly theme: ThemeMode;
  readonly onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const meta = getThemeToggleMeta(theme);

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={onToggle}
      aria-pressed={meta.isDark}
      aria-label={meta.ariaLabel}
    >
      <span className={styles.iconWrap} aria-hidden="true">
        {meta.isDark ? <SunIcon /> : <MoonIcon />}
      </span>
      <span className={styles.label}>{meta.label}</span>
    </button>
  );
}
