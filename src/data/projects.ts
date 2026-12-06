import { assertValidProjectCatalog, type ProjectCaseStudy } from '../domain/projects';

export const PERSONAL_GITHUB_URL = 'https://github.com/kniball4726';

/**
 * Catálogo centralizado de proyectos y casos técnicos destacados.
 * Para publicar nuevos repositorios, agrega un elemento aquí sin modificar los componentes UI.
 */
export const featuredProjects: readonly ProjectCaseStudy[] = assertValidProjectCatalog([
  {
    id: 'personal-optical-site',
    title: 'Sitio personal y sistema de diseño óptico',
    category: 'web',
    status: 'live',
    year: '2026',
    visualVariant: 'optical-web',
    summary:
      'Plataforma personal y asistente de consultas diseñada y desarrollada desde cero con arquitectura modular por capas, escena 3D en Three.js con carga diferida y accesibilidad WCAG 2.2 AA.',
    challenge:
      'Presentar servicios web, de escritorio y software a medida con una estética técnica distintiva sin sacrificar velocidad de carga, legibilidad en modo claro/oscuro ni accesibilidad.',
    solution:
      'Design tokens nativos con CSS Modules, escena WebGL reactiva al scroll aislada en chunk diferido con degradación silenciosa, y desarrollo guiado por especificaciones (SDD) cubierto con pruebas automatizadas.',
    highlights: [
      'Escena 3D diferida en Three.js sincronizada con tema y scroll respetando prefers-reduced-motion',
      'Soporte dual claro/oscuro sin destello inicial (anti-FOUC) y contraste WCAG 2.2 AA',
      'Asistente interactivo de consulta con envío remoto configurable y fallback local seguro',
    ],
    stack: ['React 19', 'TypeScript', 'Three.js', 'CSS Modules', 'Vitest'],
    repositoryUrl: PERSONAL_GITHUB_URL,
  },
]);
