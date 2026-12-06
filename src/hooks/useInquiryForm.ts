import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_INQUIRY_VALUES,
  validateInquiryForm,
  type DevelopmentType,
  type InquiryFieldErrors,
  type InquiryFieldName,
  type ProjectInquiryValues,
} from '../domain/inquiryForm';
import {
  deliverProjectInquiry,
  type InquiryDeliveryFn,
} from '../services/inquiryDelivery';

export type SubmittedDeliveryMode = 'sent_remote' | 'prepared_local' | 'fallback_error';

export interface SubmitOutcome {
  readonly valid: boolean;
  readonly firstInvalidField?: InquiryFieldName;
}

export interface UseInquiryFormResult {
  readonly values: ProjectInquiryValues;
  readonly visibleErrors: InquiryFieldErrors;
  readonly errorCount: number;
  readonly hasSubmittedOnce: boolean;
  readonly isSubmitting: boolean;
  readonly submittedValues: ProjectInquiryValues | null;
  readonly deliveryMode: SubmittedDeliveryMode | null;
  readonly deliveryMessage: string | null;
  readonly setFieldValue: <K extends InquiryFieldName>(
    field: K,
    value: ProjectInquiryValues[K],
  ) => void;
  readonly markFieldBlurred: (field: InquiryFieldName) => void;
  readonly submit: () => Promise<SubmitOutcome>;
  readonly reset: () => void;
}

const FIELD_ORDER: readonly InquiryFieldName[] = [
  'clientName',
  'clientEmail',
  'company',
  'developmentType',
  'projectStage',
  'timeline',
  'preferredStack',
  'projectDetails',
];

export function useInquiryForm(
  selectedDevelopmentType?: DevelopmentType,
  deliverFn: InquiryDeliveryFn = deliverProjectInquiry,
): UseInquiryFormResult {
  const [values, setValues] = useState<ProjectInquiryValues>(() => ({
    ...DEFAULT_INQUIRY_VALUES,
    ...(selectedDevelopmentType ? { developmentType: selectedDevelopmentType } : {}),
  }));
  const [touchedFields, setTouchedFields] = useState<Partial<Record<InquiryFieldName, boolean>>>(
    {},
  );
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedValues, setSubmittedValues] = useState<ProjectInquiryValues | null>(null);
  const [deliveryMode, setDeliveryMode] = useState<SubmittedDeliveryMode | null>(null);
  const [deliveryMessage, setDeliveryMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedDevelopmentType) {
      return;
    }

    setSubmittedValues(null);
    setDeliveryMode(null);
    setDeliveryMessage(null);
    setValues((prev) => ({ ...prev, developmentType: selectedDevelopmentType }));
  }, [selectedDevelopmentType]);

  const allErrors = useMemo<InquiryFieldErrors>(() => {
    const result = validateInquiryForm(values);
    return result.valid ? {} : result.errors;
  }, [values]);

  const visibleErrors = useMemo<InquiryFieldErrors>(() => {
    if (hasSubmittedOnce) {
      return allErrors;
    }

    const filtered: InquiryFieldErrors = {};
    for (const field of FIELD_ORDER) {
      if (touchedFields[field] && allErrors[field]) {
        filtered[field] = allErrors[field];
      }
    }
    return filtered;
  }, [allErrors, hasSubmittedOnce, touchedFields]);

  const errorCount = useMemo(
    () => (hasSubmittedOnce ? Object.keys(allErrors).length : 0),
    [allErrors, hasSubmittedOnce],
  );

  const setFieldValue = useCallback(
    <K extends InquiryFieldName>(field: K, value: ProjectInquiryValues[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const markFieldBlurred = useCallback((field: InquiryFieldName) => {
    setTouchedFields((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }, []);

  const submit = useCallback(async (): Promise<SubmitOutcome> => {
    setHasSubmittedOnce(true);
    const result = validateInquiryForm(values);

    if (!result.valid) {
      const firstInvalidField = FIELD_ORDER.find((field) => Boolean(result.errors[field]));
      return { valid: false, firstInvalidField };
    }

    setIsSubmitting(true);
    try {
      const delivery = await deliverFn(result.data);
      setSubmittedValues(result.data);
      if (delivery.status === 'error') {
        setDeliveryMode('fallback_error');
        setDeliveryMessage(delivery.message);
      } else {
        setDeliveryMode(delivery.status);
        setDeliveryMessage(null);
      }
      return { valid: true };
    } finally {
      setIsSubmitting(false);
    }
  }, [deliverFn, values]);

  const reset = useCallback(() => {
    setValues({
      ...DEFAULT_INQUIRY_VALUES,
      ...(selectedDevelopmentType ? { developmentType: selectedDevelopmentType } : {}),
    });
    setTouchedFields({});
    setHasSubmittedOnce(false);
    setSubmittedValues(null);
    setDeliveryMode(null);
    setDeliveryMessage(null);
  }, [selectedDevelopmentType]);

  return {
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
  };
}
