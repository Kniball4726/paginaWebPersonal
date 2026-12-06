import { isNonEmptyText, isSafeHref } from './links';
import type { ServiceCategory } from './services';

export type ProjectStatus = 'live' | 'in-progress';

export type ProjectVisualVariant = 'optical-web' | 'desktop-tool' | 'system-architecture';

export interface ProjectCaseStudy {
  readonly id: string;
  readonly title: string;
  readonly category: ServiceCategory;
  readonly status: ProjectStatus;
  readonly year: string;
  readonly visualVariant: ProjectVisualVariant;
  readonly summary: string;
  readonly challenge: string;
  readonly solution: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly repositoryUrl?: string;
  readonly liveUrl?: string;
}

export type ProjectCatalogValidationResult =
  | { readonly valid: true }
  | { readonly valid: false; readonly errors: readonly string[] };

const PROJECT_STATUS_LABELS: Readonly<Record<ProjectStatus, string>> = {
  live: 'En producción',
  'in-progress': 'En desarrollo',
};

export function getProjectStatusLabel(status: ProjectStatus): string {
  return PROJECT_STATUS_LABELS[status];
}

function validateProjectUrls(project: ProjectCaseStudy, label: string): string[] {
  const errors: string[] = [];

  if (project.repositoryUrl !== undefined && !isSafeHref(project.repositoryUrl)) {
    errors.push(`El repositorio del proyecto "${label}" contiene una URL no permitida.`);
  }

  if (project.liveUrl !== undefined && !isSafeHref(project.liveUrl)) {
    errors.push(`La URL pública del proyecto "${label}" contiene un esquema no permitido.`);
  }

  return errors;
}

function validateProjectCaseStudy(project: ProjectCaseStudy, seenIds: Set<string>): string[] {
  const errors: string[] = [];
  const label = project.title.trim() || project.id.trim() || 'sin identificar';

  if (!isNonEmptyText(project.id)) {
    errors.push(`El proyecto "${label}" debe tener un id no vacío.`);
  } else if (seenIds.has(project.id)) {
    errors.push(`El id de proyecto "${project.id}" está duplicado.`);
  } else {
    seenIds.add(project.id);
  }

  const requiredFields: ReadonlyArray<readonly [string, string]> = [
    ['title', project.title],
    ['year', project.year],
    ['summary', project.summary],
    ['challenge', project.challenge],
    ['solution', project.solution],
  ];

  for (const [field, value] of requiredFields) {
    if (!isNonEmptyText(value)) {
      errors.push(`El campo "${field}" del proyecto "${label}" no puede estar vacío.`);
    }
  }

  if (project.highlights.length === 0 || project.highlights.some((item) => !isNonEmptyText(item))) {
    errors.push(`El proyecto "${label}" debe listar al menos un logro técnico válido.`);
  }

  if (project.stack.length === 0 || project.stack.some((item) => !isNonEmptyText(item))) {
    errors.push(`El proyecto "${label}" debe listar al menos una tecnología válida.`);
  }

  errors.push(...validateProjectUrls(project, label));

  return errors;
}

export function validateProjectCatalog(
  projects: readonly ProjectCaseStudy[],
): ProjectCatalogValidationResult {
  if (projects.length === 0) {
    return {
      valid: false,
      errors: ['El catálogo de proyectos debe incluir al menos un caso destacado.'],
    };
  }

  const seenIds = new Set<string>();
  const errors = projects.flatMap((project) => validateProjectCaseStudy(project, seenIds));

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
}

export function assertValidProjectCatalog(
  projects: readonly ProjectCaseStudy[],
): readonly ProjectCaseStudy[] {
  const result = validateProjectCatalog(projects);
  if (!result.valid) {
    throw new Error(`Catálogo de proyectos inválido:\n- ${result.errors.join('\n- ')}`);
  }
  return projects;
}
