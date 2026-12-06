# Tareas 006 — Formulario Futurista Transparente de Solicitud de Proyecto

Lista de tareas atómicas y verificables derivadas de `specs/006/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/006/spec.md`, `specs/006/plan.md` y `specs/006/tasks.md` incluyendo recomendación arquitectónica de ubicación.
- [x] **T-02:** Implementar esquema y validaciones puras en `src/domain/inquiryForm.ts`, tokens transparentes en `src/styles/tokens.css` y hook `src/hooks/useInquiryForm.ts`.
- [x] **T-03:** Implementar `FormField`, `InquiryConfirmation`, `ProjectInquiryForm`, `ContactSection` e integrar en `HomePage`, `ServicesSection`, `ServiceCard` y `navigation.ts`.
- [x] **T-04:** Escribir pruebas automatizadas (`tests/domain/inquiryForm.test.ts`, `tests/components/ProjectInquiryForm.test.tsx` y actualización de `tests/pages/HomePage.test.tsx`) y ejecutar `typecheck`, `test` y `build`.
- [x] **T-05:** Ejecutar pase obligatorio de refactorización modular extrayendo `ClientFieldsGroup.tsx` y `ProjectFieldsGroup.tsx` (manteniendo todos los componentes <= 150 líneas) y convirtiendo `errors` en estado derivado puro (`useMemo`) dentro de `useInquiryForm.ts`, volviendo a correr `typecheck`, `test` y `build` en verde.
- [x] **T-06:** Cerrar `specs/006/spec.md`, `specs/006/tasks.md` y actualizar `MEMORY.md`.
