# Tareas 013 — Incorporación de `DepoPasteurAPI` en `#proyectos` y Banda Horizontal de Próximos Repositorios

Lista de tareas atómicas y verificables derivadas de `specs/013/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/013/spec.md`, `specs/013/plan.md` y `specs/013/tasks.md`.
- [x] **T-02:** Agregar `DepoPasteurAPI` en `src/data/projects.ts` sin incluir el nombre comercial del cliente.
- [x] **T-03:** Actualizar `FeaturedProjectCard.tsx`, `ProjectsSection.tsx`, `ProjectsSection.module.css`, `UpcomingProjectsCard.tsx` y `UpcomingProjectsCard.module.css` para grilla de 2 proyectos + banda horizontal inferior y `aria-label` WCAG 2.4.4.
- [x] **T-04:** Actualizar `tests/domain/projects.test.ts` y `tests/pages/HomePage.test.tsx`; verificar `npm run typecheck`, `npm test` y `npm run build`.
- [x] **T-05:** Ejecutar pase obligatorio de refactorización modular mejorando alineación vertical (`display: flex` + `.content`) y medida óptima de lectura en `FeaturedProjectCard`, re-ejecutando `typecheck`, `test` y `build` en verde.
- [x] **T-06:** Marcar `specs/013/spec.md` y `specs/013/tasks.md` como completadas y actualizar `MEMORY.md`.
