import { useCallback, useState } from 'react';
import {
  buildInquiryMailtoHref,
  formatInquirySummary,
  getDevelopmentTypeLabel,
  getProjectStageLabel,
  getProjectTimelineLabel,
  type ProjectInquiryValues,
} from '../../domain/inquiryForm';
import type { SubmittedDeliveryMode } from '../../hooks/useInquiryForm';
import { copyTextToClipboard, type ClipboardWriter } from '../../services/clipboard';
import { SafeLink } from '../common/SafeLink';
import styles from './InquiryConfirmation.module.css';

interface InquiryConfirmationProps {
  readonly values: ProjectInquiryValues;
  readonly recipientEmail: string;
  readonly deliveryMode: SubmittedDeliveryMode;
  readonly deliveryMessage?: string | null;
  readonly onReset: () => void;
  readonly clipboard?: ClipboardWriter;
}

export function InquiryConfirmation({
  values,
  recipientEmail,
  deliveryMode,
  deliveryMessage,
  onReset,
  clipboard,
}: InquiryConfirmationProps) {
  const [copyFeedback, setCopyFeedback] = useState('');
  const mailtoHref = buildInquiryMailtoHref(recipientEmail, values);
  const summaryText = formatInquirySummary(values);

  const handleCopySummary = useCallback(async () => {
    const result = await copyTextToClipboard(summaryText, clipboard);
    setCopyFeedback(
      result.ok
        ? 'Resumen copiado al portapapeles.'
        : `No se pudo copiar automáticamente. Puedes enviarlo a ${recipientEmail}.`,
    );
  }, [clipboard, recipientEmail, summaryText]);

  const heading =
    deliveryMode === 'sent_remote'
      ? 'Consulta enviada correctamente'
      : 'Consulta lista para enviar';

  const subtitle =
    deliveryMode === 'sent_remote'
      ? 'Recibí tu solicitud. Te responderé en menos de 24 horas hábiles al correo indicado.'
      : deliveryMessage ??
        'Revisé los datos y preparé tu solicitud estructurada. Ábrela en tu correo o copia el resumen para enviarlo por el canal que prefieras.';

  return (
    <div className={styles.panel} role="status" aria-live="polite">
      <div className={styles.header}>
        <h3 className={styles.heading}>{heading}</h3>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      <dl className={styles.summary}>
        <div className={styles.row}>
          <dt className={styles.term}>Cliente</dt>
          <dd className={styles.value}>
            {values.clientName} ({values.clientEmail})
          </dd>
        </div>

        {values.company ? (
          <div className={styles.row}>
            <dt className={styles.term}>Empresa o proyecto</dt>
            <dd className={styles.value}>{values.company}</dd>
          </div>
        ) : null}

        <div className={styles.row}>
          <dt className={styles.term}>Desarrollo solicitado</dt>
          <dd className={styles.value}>
            {getDevelopmentTypeLabel(values.developmentType)} —{' '}
            {getProjectStageLabel(values.projectStage)} ({getProjectTimelineLabel(values.timeline)})
          </dd>
        </div>

        {values.preferredStack ? (
          <div className={styles.row}>
            <dt className={styles.term}>Stack preferido</dt>
            <dd className={styles.value}>{values.preferredStack}</dd>
          </div>
        ) : null}

        <div className={styles.row}>
          <dt className={styles.term}>Detalles</dt>
          <dd className={styles.value}>{values.projectDetails}</dd>
        </div>
      </dl>

      <div className={styles.actions}>
        {deliveryMode !== 'sent_remote' ? (
          <SafeLink className={styles.primaryAction} href={mailtoHref}>
            Abrir en correo
          </SafeLink>
        ) : null}
        <button
          type="button"
          className={styles.secondaryAction}
          onClick={() => void handleCopySummary()}
        >
          Copiar resumen
        </button>
        <button type="button" className={styles.ghostAction} onClick={onReset}>
          Enviar otra consulta
        </button>
      </div>

      {copyFeedback ? <p className={styles.feedback}>{copyFeedback}</p> : null}
    </div>
  );
}
