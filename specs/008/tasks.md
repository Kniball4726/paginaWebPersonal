# Tareas 008 — Jerarquía y Ritmo Visual (Hero, Servicios, Proceso y Tipografía Técnica)

Lista de tareas atómicas y verificables derivadas de `specs/008/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/008/spec.md`, `specs/008/plan.md` y `specs/008/tasks.md`.
- [x] **T-02:** Cargar `IBM Plex Mono` en `index.html`, añadir `--font-mono` en `src/styles/tokens.css`, extender `src/domain/services.ts` (`StackGroup`, validación y `partitionServiceOfferings`) y actualizar `src/data/services.ts` y `src/data/profile.ts`.
- [x] **T-03:** Actualizar `HeroSection` y `OrbitalTelemetryCard` (Hero despejado, correo `mailto:` interactivo, `--font-mono` en telemetría horaria).
- [x] **T-04:** Implementar `StackBand` (`StackBand.tsx` + `StackBand.module.css`), actualizar `ServicesSection` (3 pilares + banda horizontal) y rediseñar `ProcessSection` como línea de tiempo abierta.
- [x] **T-05:** Actualizar y ampliar pruebas en `tests/domain/services.test.ts` y `tests/pages/HomePage.test.tsx`; verificar `npm run typecheck`, `npm test` y `npm run build`.
- [x] **T-06:** Ejecutar pase obligatorio de refactorización modular extrayendo `resolveServiceActionHref` en `src/domain/services.ts` y elevando targets táctiles interactivos a `44px` (`2.75rem`), re-ejecutando `typecheck`, `test` y `build` en verde.
- [x] **T-07:** Marcar `specs/008/spec.md` y `specs/008/tasks.md` como completadas y registrar decisiones en `MEMORY.md`.
