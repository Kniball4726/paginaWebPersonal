import { buildMailtoHref, isNonEmptyText } from './links';

export type ServiceCategory = 'web' | 'desktop' | 'custom' | 'stack';

export interface StackGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface ServiceOffering {
  readonly id: string;
  readonly category: ServiceCategory;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly inquirySubject: string;
  readonly stackGroups?: readonly StackGroup[];
}

export interface PartitionedServices {
  readonly coreOfferings: readonly ServiceOffering[];
  readonly stackOffering?: ServiceOffering;
}

export type ServiceCatalogValidationResult =
  | { readonly valid: true }
  | { readonly valid: false; readonly errors: readonly string[] };

function validateStackGroups(groups: readonly StackGroup[], label: string): string[] {
  const errors: string[] = [];

  if (groups.length === 0) {
    errors.push(`El servicio "${label}" no puede definir stackGroups vacío.`);
    return errors;
  }

  for (const group of groups) {
    if (!isNonEmptyText(group.label)) {
      errors.push(`Cada grupo de stack en "${label}" debe tener etiqueta.`);
    }
    if (group.items.length === 0 || group.items.some((item) => !isNonEmptyText(item))) {
      errors.push(`El grupo de stack "${group.label || 'sin nombre'}" debe listar tecnologías válidas.`);
    }
  }

  return errors;
}

function validateServiceOffering(
  offering: ServiceOffering,
  seenIds: Set<string>,
): string[] {
  const errors: string[] = [];
  const label = offering.title.trim() || offering.id.trim() || 'sin identificar';

  if (!isNonEmptyText(offering.id)) {
    errors.push(`El servicio "${label}" debe tener un id no vacío.`);
  } else if (seenIds.has(offering.id)) {
    errors.push(`El id de servicio "${offering.id}" está duplicado.`);
  } else {
    seenIds.add(offering.id);
  }

  if (!isNonEmptyText(offering.title)) {
    errors.push(`El servicio "${label}" debe tener un título.`);
  }

  if (!isNonEmptyText(offering.summary)) {
    errors.push(`El servicio "${label}" debe tener una descripción.`);
  }

  if (!isNonEmptyText(offering.inquirySubject)) {
    errors.push(`El servicio "${label}" debe definir un asunto de consulta.`);
  }

  if (
    offering.deliverables.length === 0 ||
    offering.deliverables.some((item) => !isNonEmptyText(item))
  ) {
    errors.push(`El servicio "${label}" debe listar al menos un entregable válido.`);
  }

  if (offering.stackGroups !== undefined) {
    errors.push(...validateStackGroups(offering.stackGroups, label));
  }

  return errors;
}

export function validateServiceCatalog(
  offerings: readonly ServiceOffering[],
): ServiceCatalogValidationResult {
  if (offerings.length === 0) {
    return {
      valid: false,
      errors: ['El catálogo de servicios debe incluir al menos una oferta.'],
    };
  }

  const seenIds = new Set<string>();
  const errors = offerings.flatMap((offering) => validateServiceOffering(offering, seenIds));

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
}

export function assertValidServiceCatalog(
  offerings: readonly ServiceOffering[],
): readonly ServiceOffering[] {
  const result = validateServiceCatalog(offerings);
  if (!result.valid) {
    throw new Error(`Catálogo de servicios inválido:\n- ${result.errors.join('\n- ')}`);
  }
  return offerings;
}

export function partitionServiceOfferings(
  offerings: readonly ServiceOffering[],
): PartitionedServices {
  const coreOfferings: ServiceOffering[] = [];
  let stackOffering: ServiceOffering | undefined;

  for (const offering of offerings) {
    if (offering.category === 'stack' && !stackOffering) {
      stackOffering = offering;
    } else {
      coreOfferings.push(offering);
    }
  }

  return { coreOfferings, stackOffering };
}

export function buildServiceInquiryHref(email: string, offering: ServiceOffering): string {
  return buildMailtoHref(email, offering.inquirySubject);
}

export function resolveServiceActionHref(
  email: string,
  offering: ServiceOffering,
  useContactAnchor: boolean,
): string {
  return useContactAnchor ? '#contacto' : buildServiceInquiryHref(email, offering);
}
