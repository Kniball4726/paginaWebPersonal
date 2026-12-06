# Tareas 005 — Diseño Totalmente Responsive (320px a 1440px+ y Escena 3D Adaptativa)

Lista de tareas atómicas y verificables derivadas de `specs/005/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/005/spec.md`, `specs/005/plan.md` y `specs/005/tasks.md`.
- [x] **T-02:** Implementar `getResponsiveSceneLayout` en `src/domain/sceneLayout.ts` (re-exportado en `sceneTheme.ts`), adaptarlo en `viewportSizing.ts`, `sceneAnimation.ts` y `futuristicScene.ts`, e implementar `src/hooks/useMobileMenu.ts`.
- [x] **T-03:** Crear `MobileNavDrawer`, actualizar `SiteHeader` con menú móvil accesible y pulir estilos responsive (`320px`–`1440px+`, touch targets ≥ 44px, `100dvh`, `safe-area-inset`) en todos los componentes.
- [x] **T-04:** Agregar pruebas automatizadas para encuadre 3D responsive y menú móvil accesible; ejecutar `typecheck`, `test` y `build`.
- [x] **T-05:** Ejecutar pase obligatorio de refactorización modular extrayendo `navigation.ts`, `MenuIcon.tsx`, `sceneLayout.ts` y tokens `--gutter-left`/`--gutter-right`, volviendo a correr `typecheck`, `test` y `build` en verde.
- [x] **T-06:** Cerrar `specs/005/spec.md`, `specs/005/tasks.md` y actualizar `MEMORY.md`.
