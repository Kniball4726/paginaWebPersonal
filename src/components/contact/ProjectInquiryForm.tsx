import type { FormEvent } from 'react';
import type { DevelopmentType, InquiryFieldName } from '../../domain/inquiryForm';
import { useInquiryForm } from '../../hooks/useInquiryForm';
import type { ClipboardWriter } from '../../services/clipboard';
import type { InquiryDeliveryFn } from '../../services/inquiryDelivery';
import { ClientFieldsGroup } from './ClientFieldsGroup';
import { InquiryConfirmation } from './InquiryConfirmation';
import { ProjectFieldsGroup } from './ProjectFieldsGroup';
import styles from './ProjectInquiryForm.module.css';

interface ProjectInquiryFormProps {
  readonly recipientEmail: string;
  readonly selectedDevelopmentType?: DevelopmentType;
  readonly clipboard?: ClipboardWriter;
  readonly deliverInquiry?: InquiryDeliveryFn;
}

const FIELD_DOM_IDS: Readonly<Record<InquiryFieldName, string>> = {
  clientName: 'inquiry-client-name',
  clientEmail: 'inquiry-client-email',
  company: 'inquiry-company',
  developmentType: 'inquiry-development-type',
  projectStage: 'inquiry-project-stage',
  timeline: 'inquiry-timeline',
  preferredStack: 'inquiry-preferred-stack',
  projectDetails: 'inquiry-project-details',
};

export function ProjectInquiryForm({
  recipientEmail,
  selectedDevelopmentType,
  clipboard,
  deliverInquiry,
}: ProjectInquiryFormProps) {
  const {
    values,
    visibleErrors,
    errorCount,
    hasSubmittedOnce,
    isSubmitting,
    submittedValues,
    deliveryMode,
    deliveryMessage,
    setFieldValue,
    markFieldBlurred,
    submit,
    reset,
  } = useInquiryForm(selectedDevelopmentType, deliverInquiry);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const outcome = await submit();
    if (!outcome.valid && outcome.firstInvalidField) {
      document.getElementById(FIELD_DOM_IDS[outcome.firstInvalidField])?.focus();
    }
  }

  const errorSummaryNode =
    hasSubmittedOnce && errorCount > 0 ? (
      <p className={styles.errorSummary} role="alert">
        Revisa {errorCount === 1 ? 'el campo marcado' : `los ${errorCount} campos marcados`} antes
        de enviar tu consulta.
      </p>
    ) : null;

  return (
    <div className={styles.glassFrame}>
      {submittedValues && deliveryMode ? (
        <InquiryConfirmation
          values={submittedValues}
          recipientEmail={recipientEmail}
          deliveryMode={deliveryMode}
          deliveryMessage={deliveryMessage}
          onReset={reset}
          clipboard={clipboard}
        />
      ) : (
        <form className={styles.form} onSubmit={(event) => void handleSubmit(event)} noValidate>
          <ProjectFieldsGroup
            fieldIds={FIELD_DOM_IDS}
            values={values}
            errors={visibleErrors}
            errorSummary={errorSummaryNode}
            onChange={setFieldValue}
            onBlur={markFieldBlurred}
          />
          <ClientFieldsGroup
            fieldIds={FIELD_DOM_IDS}
            values={values}
            errors={visibleErrors}
            onChange={setFieldValue}
            onBlur={markFieldBlurred}
          />

          <div className={styles.submitRow}>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? 'Enviando consulta...' : 'Enviar consulta'}
            </button>
            <p className={styles.responseNote}>
              Sin compromiso. Respuesta habitual en menos de 24 horas hábiles.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
