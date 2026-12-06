# Tareas 003 — Fondo Futurista 3D Interactivo con Three.js

Lista de tareas atómicas y verificables derivadas de `specs/003/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/003/spec.md`, `specs/003/plan.md` (justificando `three` y `@types/three`) y `specs/003/tasks.md`.
- [x] **T-02:** Agregar `three` y `@types/three` a `package.json` e instalar dependencias.
- [x] **T-03:** Implementar lógica pura 3D en `src/domain/sceneTheme.ts` y los módulos Three.js (`sceneElements.ts`, `sceneGeometry.ts`, `sceneAnimation.ts`, `viewportSizing.ts`, `webglSupport.ts`, `futuristicScene.ts`) usando `THREE.Timer`, `AnimationMixer`, `AnimationClip` y `THREE.MathUtils.damp`.
- [x] **T-04:** Implementar `src/hooks/useReducedMotion.ts`, `src/components/background/FuturisticBackdrop.tsx` (carga diferida) e integrarlo en `HomePage.tsx` y `HomePage.module.css`.
- [x] **T-05:** Escribir pruebas automatizadas (`tests/domain/sceneTheme.test.ts`, `tests/services/sceneAnimation.test.ts` y actualización de `tests/pages/HomePage.test.tsx`) y ejecutar `typecheck`, `test` y `build`.
- [x] **T-06:** Ejecutar pase obligatorio de refactorización modular extrayendo `sceneElements.ts`, `viewportSizing.ts` y `manualChunks` (`vendor-three`) en `vite.config.ts`, volviendo a verificar `typecheck`, `test` y `build` en verde.
- [x] **T-07:** Cerrar `specs/003/spec.md`, `specs/003/tasks.md` y actualizar `MEMORY.md`.
