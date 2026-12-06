# Tareas 009 — Iconografía Técnica CAD en Servicios y Coreografía 3D Reactiva al Scroll

Lista de tareas atómicas y verificables derivadas de `specs/009/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/009/spec.md`, `specs/009/plan.md` y `specs/009/tasks.md`.
- [x] **T-02:** Crear `src/components/services/ServiceIcon.tsx` + `ServiceIcon.module.css` e integrarlo en `ServiceCard.tsx` y `ServiceCard.module.css`.
- [x] **T-03:** Crear `src/domain/sceneChoreography.ts` y actualizar `src/domain/sceneTheme.ts`, `src/services/three/sceneAnimation.ts`, `src/services/three/futuristicScene.ts`, `src/components/background/FuturisticBackdrop.tsx` y `src/pages/HomePage.tsx`.
- [x] **T-04:** Ampliar pruebas en `tests/domain/sceneTheme.test.ts`, `tests/services/sceneAnimation.test.ts` y `tests/pages/HomePage.test.tsx`; verificar `npm run typecheck`, `npm test` y `npm run build`.
- [x] **T-05:** Ejecutar pase obligatorio de refactorización modular extrayendo `src/services/three/sceneMotionState.ts`, `createSceneRenderer` y `bindSceneWindowEvents` en `viewportSizing.ts`, re-ejecutando `typecheck`, `test` y `build` en verde.
- [x] **T-06:** Marcar `specs/009/spec.md` y `specs/009/tasks.md` como completadas y actualizar `MEMORY.md`.
