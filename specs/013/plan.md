# Plan Técnico 013 — Incorporación de `DepoPasteurAPI` en `#proyectos` y Banda Horizontal de Próximos Repositorios

Plan de implementación correspondiente a `specs/013/spec.md`, alineado con `docs/constitution.md`.

## 1. Archivos a modificar

```text
src/
├── data/
│   └── projects.ts                                 # (Actualizado) Añade DepoPasteurAPI (categoría custom, system-architecture, sin nombre comercial)
└── components/projects/
    ├── FeaturedProjectCard.tsx                     # (Actualizado) aria-label contextual por proyecto (WCAG 2.4.4)
    ├── ProjectsSection.tsx                         # (Actualizado) Pasa layout="banner" a UpcomingProjectsCard cuando projects.length >= 2
    ├── ProjectsSection.module.css                  # (Actualizado) Grilla de 2 columnas equilibrada para catálogo múltiple
    ├── UpcomingProjectsCard.tsx                    # (Actualizado) Prop opcional layout?: 'sidebar' | 'banner'
    └── UpcomingProjectsCard.module.css             # (Actualizado) Variante horizontal .banner (grid-column: 1 / -1) sin sticky
tests/
├── domain/projects.test.ts                         # (Actualizado) Verifica ambos casos reales y ausencia de marcas de terceros
└── pages/HomePage.test.tsx                         # (Actualizado) Verifica DepoPasteurAPI, enlaces distinguibles y preselección 'custom'
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Estrategia de verificación

- `tests/domain/projects.test.ts`: validar los 2 proyectos en `featuredProjects`, URLs reales de GitHub y categorías `web` + `custom`.
- `tests/pages/HomePage.test.tsx`: comprobar renderizado de ambos proyectos (`optical-web` + `system-architecture`), enlaces con `rel="noopener noreferrer"` y preselección de `Software a medida` desde `DepoPasteurAPI`.
- Verificación completa: `npm run typecheck`, `npm test` y `npm run build` antes y después del pase obligatorio de refactorización modular.
