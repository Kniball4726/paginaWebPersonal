import type { ReactNode } from 'react';
import {
  DEVELOPMENT_TYPE_OPTIONS,
  getResponseExpectation,
  getStackHintText,
  PROJECT_STAGE_OPTIONS,
  PROJECT_TIMELINE_OPTIONS,
  type InquiryFieldErrors,
  type InquiryFieldName,
  type ProjectInquiryValues,
} from '../../domain/inquiryForm';
import { OptionChipGroup } from '../common/OptionChipGroup';
import { FormField, getFieldDescribedBy } from './FormField';
import styles from './ProjectInquiryForm.module.css';

interface ProjectFieldsGroupProps {
  readonly fieldIds: Readonly<Record<InquiryFieldName, string>>;
  readonly values: ProjectInquiryValues;
  readonly errors: InquiryFieldErrors;
  readonly errorSummary?: ReactNode;
  readonly onChange: <K extends InquiryFieldName>(
    field: K,
    value: ProjectInquiryValues[K],
  ) => void;
  readonly onBlur: (field: InquiryFieldName) => void;
}

export function ProjectFieldsGroup({
  fieldIds,
  values,
  errors,
  errorSummary,
  onChange,
  onBlur,
}: ProjectFieldsGroupProps) {
  const isStackRequired = values.developmentType === 'stack';

  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>Configura tu consulta</legend>

      <OptionChipGroup
        name="developmentType"
        legend="Tipo de desarrollo solicitado"
        options={DEVELOPMENT_TYPE_OPTIONS}
        value={values.developmentType}
        onChange={(value) => onChange('developmentType', value)}
        layout="cards"
      />

      <OptionChipGroup
        name="projectStage"
        legend="Etapa del proyecto"
        options={PROJECT_STAGE_OPTIONS}
        value={values.projectStage}
        onChange={(value) => onChange('projectStage', value)}
      />

      <OptionChipGroup
        name="timeline"
        legend="Horizonte estimado"
        options={PROJECT_TIMELINE_OPTIONS}
        value={values.timeline}
        onChange={(value) => onChange('timeline', value)}
      />

      <p className={styles.expectation} aria-live="polite">
        {getResponseExpectation(values)}
      </p>

      {errorSummary}

      <FormField
        id={fieldIds.preferredStack}
        label="Stack o tecnologías preferidas"
        required={isStackRequired}
        hintText={getStackHintText(values)}
        error={errors.preferredStack}
      >
        <input
          id={fieldIds.preferredStack}
          name="preferredStack"
          type="text"
          required={isStackRequired}
          aria-required={isStackRequired || undefined}
          className={styles.control}
          placeholder="Ej. React, Python, .NET, Go"
          value={values.preferredStack}
          onChange={(event) => onChange('preferredStack', event.target.value)}
          onBlur={() => onBlur('preferredStack')}
          aria-invalid={Boolean(errors.preferredStack)}
          aria-describedby={getFieldDescribedBy(
            fieldIds.preferredStack,
            true,
            Boolean(errors.preferredStack),
          )}
        />
      </FormField>

      <FormField
        id={fieldIds.projectDetails}
        label="Cuéntame sobre el proyecto"
        required
        hintText="Objetivo principal, alcance estimado o problema que quieres resolver."
        error={errors.projectDetails}
      >
        <textarea
          id={fieldIds.projectDetails}
          name="projectDetails"
          rows={4}
          required
          aria-required="true"
          className={`${styles.control} ${styles.textarea}`}
          placeholder="Describe qué necesitas construir o mejorar..."
          value={values.projectDetails}
          onChange={(event) => onChange('projectDetails', event.target.value)}
          onBlur={() => onBlur('projectDetails')}
          aria-invalid={Boolean(errors.projectDetails)}
          aria-describedby={getFieldDescribedBy(
            fieldIds.projectDetails,
            true,
            Boolean(errors.projectDetails),
          )}
        />
      </FormField>
    </fieldset>
  );
}
