# Tareas 017 — Formulario Presencial de Levantamiento de Requerimientos y Aceptación Inicial de Prototipo

Lista de tareas atómicas y verificables derivadas de `specs/017/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/017/spec.md`, `specs/017/plan.md` y `specs/017/tasks.md`.
- [x] **T-02:** Crear `src/domain/viewRoute.ts`, `src/domain/discoveryOptions.ts`, `src/domain/discoveryBrief.ts`, `src/hooks/useAppView.ts` y `src/hooks/useDiscoveryBrief.ts`.
- [x] **T-03:** Implementar los componentes en `src/components/discovery/` (`DiscoveryToolbar`, `ClientMeetingSection`, `ScopeVisionSection`, `RequirementsSection`, `PrototypeSignoffSection`, `SignaturePad` y estilos con `@media print` A4).
- [x] **T-04:** Implementar `src/pages/DiscoverySheetPage.tsx`, conectar lazy routing en `src/App.tsx` y añadir acceso discreto `"Acta presencial"` en `SiteFooter.tsx`.
- [x] **T-05:** Crear `tests/domain/discoveryBrief.test.ts` y `tests/pages/DiscoverySheetPage.test.tsx`, actualizar `tests/pages/HomePage.test.tsx` y verificar `npm run typecheck`, `npm test` y `npm run build`.
- [x] **T-06:** Ejecutar pase obligatorio de refactorización modular extrayendo `src/hooks/useSignatureCanvas.ts` y `src/components/discovery/MeetingDetailsSection.tsx` para mantener todos los componentes ≤ 150 líneas (SRP), re-ejecutando `typecheck`, `test` y `build` en verde.
- [x] **T-07:** Marcar `specs/017/spec.md` y `specs/017/tasks.md` como completadas y actualizar `MEMORY.md`.
