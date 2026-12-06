# Tareas 007 — Experiencia Interactiva con Clientes, Asistente de Consulta y Mejoras UX/WCAG 2.2

Lista de tareas atómicas y verificables derivadas de `specs/007/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/007/spec.md`, `specs/007/plan.md` y `specs/007/tasks.md`.
- [x] **T-02:** Actualizar `src/domain/inquiryForm.ts` + `src/domain/inquiryOptions.ts`, crear `src/domain/process.ts`, `src/data/process.ts`, actualizar `src/data/profile.ts`, implementar `src/services/inquiryDelivery.ts`, `src/hooks/useInquiryForm.ts` y `src/hooks/useActiveSection.ts`.
- [x] **T-03:** Implementar `OptionChipGroup`, `ProcessSection`, actualizar `FormField`, `ClientFieldsGroup`, `ProjectFieldsGroup`, `ProjectInquiryForm`, `InquiryConfirmation`, `ContactSection`, `SiteHeader`, `MobileNavDrawer`, `navigation.ts`, `HomePage.tsx`, `.env.example` y tokens WCAG en `src/styles/tokens.css`.
- [x] **T-04:** Agregar/actualizar pruebas en `tests/domain/inquiryForm.test.ts`, `tests/services/inquiryDelivery.test.ts`, `tests/components/ProjectInquiryForm.test.tsx` y `tests/pages/HomePage.test.tsx`; verificar `typecheck`, `test` y `build`.
- [x] **T-05:** Ejecutar pase obligatorio de refactorización modular extrayendo `src/domain/inquiryOptions.ts`, `getStackHintText` y eliminando cierre de array en `useActiveSection.ts`, volviendo a correr `typecheck`, `test` y `build` en verde.
- [x] **T-06:** Cerrar `specs/007/spec.md`, `specs/007/tasks.md` y actualizar `MEMORY.md`.
