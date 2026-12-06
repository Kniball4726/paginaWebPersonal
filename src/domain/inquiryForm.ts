import {
  getDevelopmentTypeLabel,
  getProjectStageLabel,
  getProjectTimelineLabel,
  isDevelopmentType,
  isProjectStage,
  isProjectTimeline,
  type ProjectInquiryValues,
} from './inquiryOptions';
import { isNonEmptyText, isValidEmail } from './links';

export {
  DEFAULT_INQUIRY_VALUES,
  DEVELOPMENT_TYPE_OPTIONS,
  getDevelopmentTypeLabel,
  getProjectStageLabel,
  getProjectTimelineLabel,
  getResponseExpectation,
  getStackHintText,
  isDevelopmentType,
  PROJECT_STAGE_OPTIONS,
  PROJECT_TIMELINE_OPTIONS,
  type DevelopmentType,
  type ProjectInquiryValues,
  type ProjectStage,
  type ProjectTimeline,
  type SelectableOption,
} from './inquiryOptions';

export type InquiryFieldName = keyof ProjectInquiryValues;

export const INQUIRY_FIELD_ORDER: readonly InquiryFieldName[] = [
  'developmentType',
  'projectStage',
  'timeline',
  'preferredStack',
  'projectDetails',
  'clientName',
  'clientEmail',
  'company',
];

export type InquiryFieldErrors = Partial<Record<InquiryFieldName, string>>;

export type InquiryValidationResult =
  | { readonly valid: true; readonly data: ProjectInquiryValues }
  | { readonly valid: false; readonly errors: InquiryFieldErrors };

export function validateInquiryForm(values: ProjectInquiryValues): InquiryValidationResult {
  const normalized: ProjectInquiryValues = {
    clientName: values.clientName.trim(),
    clientEmail: values.clientEmail.trim(),
    company: values.company.trim(),
    developmentType: values.developmentType,
    projectStage: values.projectStage,
    timeline: values.timeline,
    preferredStack: values.preferredStack.trim(),
    projectDetails: values.projectDetails.trim(),
  };

  const errors: InquiryFieldErrors = {};

  if (normalized.clientName.length < 2) {
    errors.clientName = 'Ingresa tu nombre (mínimo 2 caracteres).';
  }

  if (!isValidEmail(normalized.clientEmail)) {
    errors.clientEmail = 'Ingresa un correo electrónico válido.';
  }

  if (!isDevelopmentType(normalized.developmentType)) {
    errors.developmentType = 'Selecciona el tipo de desarrollo que necesitas.';
  }

  if (!isProjectStage(normalized.projectStage)) {
    errors.projectStage = 'Selecciona en qué etapa se encuentra el proyecto.';
  }

  if (!isProjectTimeline(normalized.timeline)) {
    errors.timeline = 'Selecciona un horizonte estimado.';
  }

  if (normalized.developmentType === 'stack' && normalized.preferredStack.length < 2) {
    errors.preferredStack = 'Indica el stack o las tecnologías que prefieres utilizar.';
  }

  if (normalized.projectDetails.length < 15) {
    errors.projectDetails = 'Cuéntame brevemente tu proyecto (mínimo 15 caracteres).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, data: normalized };
}

export function formatInquirySummary(values: ProjectInquiryValues): string {
  const lines = [
    `Nombre: ${values.clientName}`,
    `Correo: ${values.clientEmail}`,
    ...(isNonEmptyText(values.company) ? [`Empresa / Proyecto: ${values.company}`] : []),
    `Tipo de desarrollo: ${getDevelopmentTypeLabel(values.developmentType)}`,
    `Etapa: ${getProjectStageLabel(values.projectStage)}`,
    `Horizonte: ${getProjectTimelineLabel(values.timeline)}`,
    ...(isNonEmptyText(values.preferredStack) ? [`Stack preferido: ${values.preferredStack}`] : []),
    '',
    'Detalles del proyecto:',
    values.projectDetails,
  ];

  return lines.join('\n');
}

export function buildInquiryMailtoHref(
  recipientEmail: string,
  values: ProjectInquiryValues,
): string {
  const cleanRecipient = recipientEmail.trim();
  if (!isValidEmail(cleanRecipient)) {
    throw new Error(`Correo destinatario inválido: "${recipientEmail}"`);
  }

  const subject = `Nueva consulta (${getDevelopmentTypeLabel(values.developmentType)}) — ${values.clientName}`;
  const body = formatInquirySummary(values);

  return `mailto:${cleanRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
