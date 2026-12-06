# Plan Técnico 010 — Sección de Trabajo Destacado y Proyectos (`#proyectos`)

Plan de implementación correspondiente a `specs/010/spec.md`, alineado con `docs/constitution.md` y `.agents/skills/frontend-design/SKILL.md`.

## 1. Arquitectura modular en `src/`

```text
src/
├── domain/
│   └── projects.ts                           # (Nuevo) Tipos ProjectCaseStudy, estados y validación pura con isSafeHref
├── data/
│   └── projects.ts                           # (Nuevo) Catálogo editable con el caso real (https://github.com/kniball4726)
├── components/
│   ├── layout/
│   │   └── navigation.ts                     # (Actualizado) Añade Proyectos (#proyectos) a PRIMARY_NAV_ITEMS y TRACKED_SECTION_IDS
│   └── projects/
│       ├── ProjectSchematic.tsx              # (Nuevo) Diagrama SVG técnico adaptable a dark/light (aria-hidden)
│       ├── ProjectSchematic.module.css       # (Nuevo) Estilos del plano técnico óptico
│       ├── FeaturedProjectCard.tsx           # (Nuevo) Tarjeta editorial del caso destacado (esquema + desafío/solución + stack + CTAs)
│       ├── FeaturedProjectCard.module.css    # (Nuevo) Layout interno y contraste tipográfico
│       ├── UpcomingProjectsCard.tsx          # (Nuevo) Tarjeta complementaria honesta de próximos repositorios en desarrollo
│       ├── UpcomingProjectsCard.module.css   # (Nuevo) Superficie diferenciada con borde técnico discontinuo
│       ├── ProjectsSection.tsx               # (Nuevo) Sección #proyectos con layout asimétrico adaptable
│       └── ProjectsSection.module.css        # (Nuevo) Grilla asimétrica (1.55fr / 0.85fr en desktop, 1fr en móvil)
└── pages/
    └── HomePage.tsx                          # (Actualizado) Inserta ProjectsSection entre ServicesSection y ProcessSection
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Contratos e interfaces

- **`src/domain/projects.ts`:**
  ```ts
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
  ```
- **`HomePageProps`:** añade prop opcional `readonly projects?: readonly ProjectCaseStudy[]` con default `featuredProjects` (retrocompatible al 100%).

## 3. Estrategia de verificación

- `tests/domain/projects.test.ts`: pruebas de validación del catálogo real, rechazo de campos vacíos, IDs duplicados y URLs inseguras (`javascript:`, `data:`), y mapeo de `getProjectStatusLabel`.
- `tests/pages/HomePage.test.tsx`: verificar enlace `Proyectos` (`#proyectos`) en navegación principal y móvil, renderizado del caso destacado con enlace seguro a `https://github.com/kniball4726`, tarjeta de próximos proyectos y preselección de categoría en `#contacto`.
- Verificación completa: `npm run typecheck`, `npm test` y `npm run build` antes y después de la refactorización modular.
