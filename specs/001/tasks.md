# Tareas 001 — Base del Sitio Personal y Sección Hero Editorial

Lista de tareas atómicas y verificables derivadas de `specs/001/plan.md`.

## Completadas

- [x] **T-01:** Completar `docs/constitution.md` con visión, stack y reglas de arquitectura.
- [x] **T-02:** Redactar y revisar `specs/001/spec.md`, `specs/001/plan.md` y `specs/001/tasks.md`.
- [x] **T-03:** Inicializar proyecto base con `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `index.html` y scripts (`dev`, `build`, `preview`, `typecheck`, `test`).
- [x] **T-04:** Implementar la capa de dominio (`src/domain/links.ts`, `src/domain/profile.ts`), datos editables de Gregory Rodriguez (`src/data/profile.ts`) y servicio de portapapeles (`src/services/clipboard.ts`).
- [x] **T-05:** Crear el sistema de diseño minimalista editorial (`src/styles/tokens.css`, `src/styles/global.css`) y el hook `src/hooks/useCopyEmail.ts`.
- [x] **T-06:** Implementar componentes accesibles (`SafeLink`, `SiteHeader`, `AvailabilityBadge`, `HeroActions`, `HeroFactsCard`, `HeroSection`, `SiteFooter`) y composición en `HomePage.tsx` / `App.tsx`.
- [x] **T-07:** Escribir pruebas automatizadas en `tests/` (dominio, servicio de portapapeles e integración/accesibilidad de `HomePage`) y verificar `npm run typecheck`, `npm test` y `npm run build` en verde.
- [x] **T-08:** Ejecutar pase de refactorización modular extrayendo `src/domain/links.ts`, `src/components/common/SafeLink.tsx` y `src/components/hero/HeroActions.tsx`, volviendo a correr `typecheck`, `test` y `build` en verde.
- [x] **T-09:** Actualizar `MEMORY.md` y marcar `specs/001/spec.md` y `specs/001/tasks.md` como completados.
