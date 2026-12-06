# Tareas 002 — Rediseño Futurista de Precisión Óptica y Botón de Dark Mode

Lista de tareas atómicas y verificables derivadas de `specs/002/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/002/spec.md`, `specs/002/plan.md`, `specs/002/tasks.md` y alinear `docs/constitution.md`.
- [x] **T-02:** Implementar dominio puro de tema (`src/domain/theme.ts`), reloj de Argentina (`src/domain/clock.ts`), servicio de persistencia (`src/services/themeStorage.ts`) y hooks (`src/hooks/useTheme.ts`, `src/hooks/useArgentinaClock.ts`).
- [x] **T-03:** Actualizar `index.html` (tipografías `Space Grotesk` + `IBM Plex Sans` y script anti-FOUC), `src/styles/tokens.css` (modos `dark` y `light`) y `src/styles/global.css`.
- [x] **T-04:** Implementar `ThemeToggle`, `OrbitalTelemetryCard` y rediseñar `SiteHeader`, `AvailabilityBadge`, `HeroActions`, `HeroSection`, `SiteFooter`, `HomePage` y `src/data/profile.ts` eliminando `HeroFactsCard`.
- [x] **T-05:** Agregar pruebas automatizadas en `tests/domain/theme.test.ts`, `tests/domain/clock.test.ts`, `tests/services/themeStorage.test.ts` y ampliar `tests/pages/HomePage.test.tsx`; ejecutar `typecheck`, `test` y `build`.
- [x] **T-06:** Ejecutar pase obligatorio de refactorización modular extrayendo `getThemeDisplayLabel`, `ThemeIcons.tsx`, `OrbitalCrest.tsx` y purificando `useTheme.ts` para StrictMode, volviendo a verificar `typecheck`, `test` y `build` en verde.
- [x] **T-07:** Cerrar `specs/002/spec.md`, `specs/002/tasks.md` y actualizar `MEMORY.md`.
