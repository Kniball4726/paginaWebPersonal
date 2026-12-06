import type { ThemeMode } from '../../domain/theme';
import { ThemeToggle } from '../common/ThemeToggle';
import styles from './DiscoveryToolbar.module.css';

interface DiscoveryToolbarProps {
  readonly theme: ThemeMode;
  readonly copyFeedback: string;
  readonly onToggleTheme: () => void;
  readonly onBackHome: () => void;
  readonly onPrint: () => void;
  readonly onCopyMarkdown: () => void;
  readonly onReset: () => void;
}

export function DiscoveryToolbar({
  theme,
  copyFeedback,
  onToggleTheme,
  onBackHome,
  onPrint,
  onCopyMarkdown,
  onReset,
}: DiscoveryToolbarProps) {
  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <button type="button" className={styles.backButton} onClick={onBackHome}>
            Volver al sitio
          </button>
          <span className={styles.title}>Modo reunión presencial</span>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.primaryButton} onClick={onPrint}>
            Imprimir / Guardar PDF
          </button>
          <button type="button" className={styles.secondaryButton} onClick={onCopyMarkdown}>
            Copiar acta en Markdown
          </button>
          <button type="button" className={styles.ghostButton} onClick={onReset}>
            Limpiar acta
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>

      {copyFeedback ? (
        <p className={styles.feedback} role="status" aria-live="polite">
          {copyFeedback}
        </p>
      ) : null}
    </header>
  );
}
