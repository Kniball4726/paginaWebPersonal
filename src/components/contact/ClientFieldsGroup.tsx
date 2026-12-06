import type {
  InquiryFieldErrors,
  InquiryFieldName,
  ProjectInquiryValues,
} from '../../domain/inquiryForm';
import { FormField, getFieldDescribedBy } from './FormField';
import styles from './ProjectInquiryForm.module.css';

interface ClientFieldsGroupProps {
  readonly fieldIds: Readonly<Record<InquiryFieldName, string>>;
  readonly values: ProjectInquiryValues;
  readonly errors: InquiryFieldErrors;
  readonly onChange: <K extends InquiryFieldName>(
    field: K,
    value: ProjectInquiryValues[K],
  ) => void;
  readonly onBlur: (field: InquiryFieldName) => void;
}

export function ClientFieldsGroup({
  fieldIds,
  values,
  errors,
  onChange,
  onBlur,
}: ClientFieldsGroupProps) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>Datos del cliente</legend>

      <div className={styles.twoColumns}>
        <FormField
          id={fieldIds.clientName}
          label="Nombre completo"
          required
          error={errors.clientName}
        >
          <input
            id={fieldIds.clientName}
            name="clientName"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            className={styles.control}
            placeholder="Tu nombre"
            value={values.clientName}
            onChange={(event) => onChange('clientName', event.target.value)}
            onBlur={() => onBlur('clientName')}
            aria-invalid={Boolean(errors.clientName)}
            aria-describedby={getFieldDescribedBy(
              fieldIds.clientName,
              false,
              Boolean(errors.clientName),
            )}
          />
        </FormField>

        <FormField
          id={fieldIds.clientEmail}
          label="Correo electrónico"
          required
          error={errors.clientEmail}
        >
          <input
            id={fieldIds.clientEmail}
            name="clientEmail"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            className={styles.control}
            placeholder="nombre@empresa.com"
            value={values.clientEmail}
            onChange={(event) => onChange('clientEmail', event.target.value)}
            onBlur={() => onBlur('clientEmail')}
            aria-invalid={Boolean(errors.clientEmail)}
            aria-describedby={getFieldDescribedBy(
              fieldIds.clientEmail,
              false,
              Boolean(errors.clientEmail),
            )}
          />
        </FormField>
      </div>

      <FormField id={fieldIds.company} label="Empresa o proyecto" error={errors.company}>
        <input
          id={fieldIds.company}
          name="company"
          type="text"
          autoComplete="organization"
          className={styles.control}
          placeholder="Nombre de tu empresa, startup o iniciativa"
          value={values.company}
          onChange={(event) => onChange('company', event.target.value)}
          onBlur={() => onBlur('company')}
        />
      </FormField>
    </fieldset>
  );
}
