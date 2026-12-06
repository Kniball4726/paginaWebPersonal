import type { PrimaryCta } from '../../domain/profile';
import { useCopyEmail } from '../../hooks/useCopyEmail';
import type { ClipboardWriter } from '../../services/clipboard';
import { SafeLink } from '../common/SafeLink';
import styles from './HeroActions.module.css';

interface HeroActionsProps {
  readonly primaryCta: PrimaryCta;
  readonly contactEmail: string;
  readonly clipboard?: ClipboardWriter;
}

export function HeroActions({ primaryCta, contactEmail, clipboard }: HeroActionsProps) {
  const { status, feedbackMessage, copyEmail } = useCopyEmail(contactEmail, undefined, clipboard);

  const copyButtonLabel =
    status === 'copied'
      ? 'Correo copiado'
      : status === 'error'
        ? 'Reintentar copia'
        : 'Copiar correo';

  return (
    <div className={styles.wrapper}>
      <div className={styles.actions}>
        <SafeLink
          className={styles.primaryCta}
          href={primaryCta.href}
          external={primaryCta.external}
        >
          {primaryCta.label}
        </SafeLink>

        <button type="button" className={styles.secondaryCta} onClick={() => void copyEmail()}>
          {copyButtonLabel}
        </button>
      </div>

      <p className={styles.feedback} role="status" aria-live="polite">
        {feedbackMessage}
      </p>
    </div>
  );
}
