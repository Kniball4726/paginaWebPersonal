import { describe, expect, it } from 'vitest';
import { featuredProjects, PERSONAL_GITHUB_URL } from '../../src/data/projects';
import {
  assertValidProjectCatalog,
  getProjectStatusLabel,
  validateProjectCatalog,
  type ProjectCaseStudy,
} from '../../src/domain/projects';

describe('domain/projects', () => {
  it('valida el catálogo real apuntando al repositorio personal de GitHub', () => {
    expect(validateProjectCatalog(featuredProjects)).toEqual({ valid: true });
    expect(featuredProjects[0]?.repositoryUrl).toBe(PERSONAL_GITHUB_URL);
    expect(getProjectStatusLabel('live')).toBe('En producción');
    expect(getProjectStatusLabel('in-progress')).toBe('En desarrollo');
  });

  it('rechaza catálogos vacíos, ids duplicados, campos faltantes o URLs inseguras', () => {
    expect(validateProjectCatalog([]).valid).toBe(false);

    const invalidCatalog: ProjectCaseStudy[] = [
      {
        id: 'dup-project',
        title: '   ',
        category: 'web',
        status: 'live',
        year: '',
        visualVariant: 'optical-web',
        summary: 'Resumen',
        challenge: '',
        solution: 'Solución',
        highlights: [],
        stack: [''],
        repositoryUrl: 'javascript:alert(1)',
        liveUrl: 'data:text/html,boom',
      },
      {
        id: 'dup-project',
        title: 'Duplicado',
        category: 'desktop',
        status: 'in-progress',
        year: '2026',
        visualVariant: 'desktop-tool',
        summary: 'Resumen válido',
        challenge: 'Desafío válido',
        solution: 'Solución válida',
        highlights: ['Hito'],
        stack: ['TypeScript'],
      },
    ];

    const result = validateProjectCatalog(invalidCatalog);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.some((e) => e.includes('duplicado'))).toBe(true);
      expect(result.errors.some((e) => e.includes('URL no permitida'))).toBe(true);
      expect(result.errors.some((e) => e.includes('esquema no permitido'))).toBe(true);
    }

    expect(() => assertValidProjectCatalog(invalidCatalog)).toThrow(
      /Catálogo de proyectos inválido/i,
    );
  });
});
