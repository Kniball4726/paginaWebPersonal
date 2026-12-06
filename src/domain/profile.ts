import { buildMailtoHref, isNonEmptyText, isSafeHref, isValidEmail } from './links';

export { buildMailtoHref, isNonEmptyText, isSafeHref, isValidEmail };

export type AvailabilityStatus = 'available' | 'limited' | 'unavailable';

export type AvailabilityTone = 'positive' | 'caution' | 'neutral';

export interface AvailabilityMeta {
  readonly label: string;
  readonly tone: AvailabilityTone;
}

export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
}

export interface HighlightFact {
  readonly label: string;
  readonly value: string;
}

export interface PrimaryCta {
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
}

export interface FreelancerProfile {
  readonly name: string;
  readonly brandLabel: string;
  readonly role: string;
  readonly availability: AvailabilityStatus;
  readonly eyebrow: string;
  readonly headline: string;
  readonly subheadline: string;
  readonly specialties: readonly string[];
  readonly facts: readonly HighlightFact[];
  readonly contactEmail: string;
  readonly primaryCta: PrimaryCta;
  readonly socialLinks: readonly SocialLink[];
}

export type ProfileValidationResult =
  | { readonly valid: true }
  | { readonly valid: false; readonly errors: readonly string[] };

const AVAILABILITY_META_MAP: Record<AvailabilityStatus, AvailabilityMeta> = {
  available: {
    label: 'Disponible para nuevos proyectos',
    tone: 'positive',
  },
  limited: {
    label: 'Agenda limitada para este mes',
    tone: 'caution',
  },
  unavailable: {
    label: 'Agenda completa temporalmente',
    tone: 'neutral',
  },
};

export function getAvailabilityMeta(status: AvailabilityStatus): AvailabilityMeta {
  return AVAILABILITY_META_MAP[status];
}

function validateRequiredFields(profile: FreelancerProfile): string[] {
  const errors: string[] = [];
  const requiredFields: ReadonlyArray<readonly [string, string]> = [
    ['name', profile.name],
    ['brandLabel', profile.brandLabel],
    ['role', profile.role],
    ['eyebrow', profile.eyebrow],
    ['headline', profile.headline],
    ['subheadline', profile.subheadline],
    ['primaryCta.label', profile.primaryCta.label],
  ];

  for (const [fieldName, value] of requiredFields) {
    if (!isNonEmptyText(value)) {
      errors.push(`El campo obligatorio "${fieldName}" no puede estar vacío.`);
    }
  }

  return errors;
}

function validateCollections(profile: FreelancerProfile): string[] {
  const errors: string[] = [];

  if (profile.specialties.length === 0 || profile.specialties.some((item) => !isNonEmptyText(item))) {
    errors.push('Debe existir al menos una especialidad válida en el perfil.');
  }

  if (
    profile.facts.length === 0 ||
    profile.facts.some((fact) => !isNonEmptyText(fact.label) || !isNonEmptyText(fact.value))
  ) {
    errors.push('Todos los datos clave del perfil deben tener etiqueta y valor.');
  }

  for (const link of profile.socialLinks) {
    if (!isNonEmptyText(link.id) || !isNonEmptyText(link.label)) {
      errors.push('Cada enlace profesional debe tener id y etiqueta visibles.');
    }
    if (!isSafeHref(link.href)) {
      errors.push(`El enlace "${link.label || link.id}" contiene un destino no permitido.`);
    }
  }

  return errors;
}

export function validateFreelancerProfile(profile: FreelancerProfile): ProfileValidationResult {
  const errors: string[] = [
    ...validateRequiredFields(profile),
    ...validateCollections(profile),
  ];

  if (!isValidEmail(profile.contactEmail)) {
    errors.push('El campo "contactEmail" debe ser un correo electrónico válido.');
  }

  if (!isSafeHref(profile.primaryCta.href)) {
    errors.push('El enlace de "primaryCta.href" contiene un esquema no permitido.');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
}

export function assertValidFreelancerProfile(profile: FreelancerProfile): FreelancerProfile {
  const result = validateFreelancerProfile(profile);
  if (!result.valid) {
    throw new Error(`Perfil de freelancer inválido:\n- ${result.errors.join('\n- ')}`);
  }
  return profile;
}
