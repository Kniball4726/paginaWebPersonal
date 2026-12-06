export type MeetingModality = 'presencial' | 'hibrida' | 'remota';

export type SolutionKind = 'web' | 'desktop' | 'api' | 'custom' | 'mobile';

export type RequirementPriority = 'alta' | 'media' | 'baja';

export type NonFunctionalFlag =
  | 'offline'
  | 'lan'
  | 'cloud'
  | 'auth-rbac'
  | 'audit-logs'
  | 'backups'
  | 'external-integrations'
  | 'responsive-mobile';

export interface LabeledChoice<T extends string> {
  readonly value: T;
  readonly label: string;
}

export const MEETING_MODALITY_OPTIONS: readonly LabeledChoice<MeetingModality>[] = [
  { value: 'presencial', label: 'Presencial' },
  { value: 'hibrida', label: 'Híbrida' },
  { value: 'remota', label: 'Videollamada' },
];

export const SOLUTION_KIND_OPTIONS: readonly LabeledChoice<SolutionKind>[] = [
  { value: 'web', label: 'Aplicación web' },
  { value: 'desktop', label: 'Aplicación de escritorio' },
  { value: 'api', label: 'API / Backend' },
  { value: 'custom', label: 'Software a medida' },
  { value: 'mobile', label: 'Móvil / PWA' },
];

export const REQUIREMENT_PRIORITY_OPTIONS: readonly LabeledChoice<RequirementPriority>[] = [
  { value: 'alta', label: 'Alta (MVP)' },
  { value: 'media', label: 'Media' },
  { value: 'baja', label: 'Baja' },
];

export const NON_FUNCTIONAL_FLAG_OPTIONS: readonly LabeledChoice<NonFunctionalFlag>[] = [
  { value: 'auth-rbac', label: 'Usuarios, login y roles (RBAC)' },
  { value: 'audit-logs', label: 'Registro de auditoría / historial' },
  { value: 'backups', label: 'Copias de seguridad periódicas' },
  { value: 'offline', label: 'Operación sin internet (offline-first)' },
  { value: 'lan', label: 'Uso en red local (LAN / oficina)' },
  { value: 'cloud', label: 'Despliegue en la nube (HTTPS)' },
  { value: 'responsive-mobile', label: 'Acceso desde celulares / tablets' },
  { value: 'external-integrations', label: 'Integración con Excel, PDF, ERP o APIs' },
];

export function getSolutionKindLabel(kind: SolutionKind): string {
  return SOLUTION_KIND_OPTIONS.find((item) => item.value === kind)?.label ?? kind;
}

export function getPriorityLabel(priority: RequirementPriority): string {
  return REQUIREMENT_PRIORITY_OPTIONS.find((item) => item.value === priority)?.label ?? priority;
}

export function getNonFunctionalLabel(flag: NonFunctionalFlag): string {
  return NON_FUNCTIONAL_FLAG_OPTIONS.find((item) => item.value === flag)?.label ?? flag;
}
