import type { ServiceCategory } from './services';

export type DevelopmentType = ServiceCategory;
export type ProjectStage = 'new' | 'existing' | 'team';
export type ProjectTimeline = 'urgent' | 'quarter' | 'exploring';

export interface SelectableOption<T extends string> {
  readonly value: T;
  readonly label: string;
  readonly description?: string;
}

export interface ProjectInquiryValues {
  readonly clientName: string;
  readonly clientEmail: string;
  readonly company: string;
  readonly developmentType: DevelopmentType;
  readonly projectStage: ProjectStage;
  readonly timeline: ProjectTimeline;
  readonly preferredStack: string;
  readonly projectDetails: string;
}

export const DEVELOPMENT_TYPE_OPTIONS: readonly SelectableOption<DevelopmentType>[] = [
  {
    value: 'web',
    label: 'Aplicaciones web',
    description: 'Plataformas SaaS, paneles y APIs',
  },
  {
    value: 'desktop',
    label: 'Aplicaciones de escritorio',
    description: 'Windows, macOS o Linux',
  },
  {
    value: 'custom',
    label: 'Software a medida',
    description: 'Sistemas internos e integraciones',
  },
  {
    value: 'stack',
    label: 'En el stack que prefieras',
    description: 'Adaptado a tu tecnología',
  },
];

export const PROJECT_STAGE_OPTIONS: readonly SelectableOption<ProjectStage>[] = [
  { value: 'new', label: 'Idea desde cero' },
  { value: 'existing', label: 'Mejorar o escalar existente' },
  { value: 'team', label: 'Sumarme a un equipo' },
];

export const PROJECT_TIMELINE_OPTIONS: readonly SelectableOption<ProjectTimeline>[] = [
  { value: 'urgent', label: 'Este mes' },
  { value: 'quarter', label: '1 a 3 meses' },
  { value: 'exploring', label: 'Solo explorando' },
];

export const DEFAULT_INQUIRY_VALUES: ProjectInquiryValues = {
  clientName: '',
  clientEmail: '',
  company: '',
  developmentType: 'web',
  projectStage: 'new',
  timeline: 'quarter',
  preferredStack: '',
  projectDetails: '',
};

const VALID_DEVELOPMENT_TYPES = new Set<string>(DEVELOPMENT_TYPE_OPTIONS.map((o) => o.value));
const VALID_PROJECT_STAGES = new Set<string>(PROJECT_STAGE_OPTIONS.map((o) => o.value));
const VALID_TIMELINES = new Set<string>(PROJECT_TIMELINE_OPTIONS.map((o) => o.value));

export function isDevelopmentType(value: string): value is DevelopmentType {
  return VALID_DEVELOPMENT_TYPES.has(value);
}

export function isProjectStage(value: string): value is ProjectStage {
  return VALID_PROJECT_STAGES.has(value);
}

export function isProjectTimeline(value: string): value is ProjectTimeline {
  return VALID_TIMELINES.has(value);
}

export function getDevelopmentTypeLabel(type: DevelopmentType): string {
  return DEVELOPMENT_TYPE_OPTIONS.find((o) => o.value === type)?.label ?? 'Desarrollo de software';
}

export function getProjectStageLabel(stage: ProjectStage): string {
  return PROJECT_STAGE_OPTIONS.find((o) => o.value === stage)?.label ?? 'Proyecto';
}

export function getProjectTimelineLabel(timeline: ProjectTimeline): string {
  return PROJECT_TIMELINE_OPTIONS.find((o) => o.value === timeline)?.label ?? 'A definir';
}

export function getResponseExpectation(values: ProjectInquiryValues): string {
  const typeLabel = getDevelopmentTypeLabel(values.developmentType).toLowerCase();
  if (values.timeline === 'urgent') {
    return `Prioridad alta para ${typeLabel}: te responderé hoy o en menos de 24 h hábiles con disponibilidad inmediata.`;
  }
  if (values.projectStage === 'existing') {
    return `Revisión inicial para ${typeLabel} sobre base existente: te responderé en menos de 24 h hábiles con preguntas clave y plan de acción.`;
  }
  return `Propuesta inicial para ${typeLabel}: te responderé en menos de 24 h hábiles con alcance sugerido y próximos pasos.`;
}

export function getStackHintText(values: ProjectInquiryValues): string {
  if (values.developmentType === 'stack') {
    return 'Indica el lenguaje, framework o infraestructura requerida.';
  }
  if (values.projectStage === 'existing') {
    return 'Menciona el stack actual de tu aplicación si ya está en producción.';
  }
  return 'Si tienes preferencia tecnológica, indícala aquí.';
}
