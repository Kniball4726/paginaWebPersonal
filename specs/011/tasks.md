# Tareas 011 — Identidad Externa (Favicon SVG, `theme-color` y Metadatos Open Graph / Twitter Card)

Lista de tareas atómicas y verificables derivadas de `specs/011/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/011/spec.md`, `specs/011/plan.md` y `specs/011/tasks.md`.
- [x] **T-02:** Crear `public/favicon.svg` y generar `public/og-card.png` (`1200×630` PNG validado visualmente).
- [x] **T-03:** Actualizar `index.html` con favicon, `theme-color` dual, Open Graph y Twitter Card, y crear `src/domain/siteMetadata.ts`.
- [x] **T-04:** Crear `tests/domain/siteMetadata.test.ts` y ejecutar `npm run typecheck`, `npm test` y `npm run build` verificando activos en `dist/`.
- [x] **T-05:** Ejecutar pase obligatorio de refactorización modular derivando las validaciones de `validateHtmlHeadMetadata` desde `SITE_METADATA` como única fuente de verdad y re-ejecutar `typecheck`, `test` y `build` en verde.
- [x] **T-06:** Marcar `specs/011/spec.md` y `specs/011/tasks.md` como completadas y actualizar `MEMORY.md`.
