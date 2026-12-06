import { describe, expect, it } from 'vitest';
import { featuredProjects } from '../../src/data/projects';
import {
  assertValidProjectCatalog,
  getProjectStatusLabel,
  validateProjectCatalog,
  type ProjectCaseStudy,
} from '../../src/domain/projects';

describe('domain/projects', () => {
  it('valida el catálogo real con los 3 pilares (sitio personal, DepoPasteurAPI y StockAgent) sin marcas de terceros', () => {
    expect(validateProjectCatalog(featuredProjects)).toEqual({ valid: true });
    expect(featuredProjects).toHaveLength(3);
    expect(featuredProjects.map((project) => project.category)).toEqual([
      'web',
      'custom',
      'desktop',
    ]);
    expect(featuredProjects[0]?.repositoryUrl).toBe(
      'https://github.com/Kniball4726/paginaWebPersonal',
    );

    const apiProject = featuredProjects.find((project) => project.id === 'depo-pasteur-api');
    expect(apiProject?.visualVariant).toBe('system-architecture');
    expect(apiProject?.repositoryUrl).toBe('https://github.com/Kniball4726/DepoPasteurAPI');

    const desktopProject = featuredProjects.find((project) => project.id === 'stock-agent');
    expect(desktopProject?.visualVariant).toBe('desktop-tool');
    expect(desktopProject?.repositoryUrl).toBe('https://github.com/Kniball4726/Agentes');

    const serialized = JSON.stringify(featuredProjects);
    expect(serialized).not.toMatch(/web\s*supplements|ultratech/i);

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
