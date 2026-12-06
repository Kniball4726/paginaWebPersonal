# Tareas 012 — Remediación de Auditoría UX/UI y Cumplimiento WCAG 2.2 AA

Lista de tareas atómicas y verificables derivadas de `specs/012/plan.md`.

## Completadas

- [x] **T-01:** Documentar `specs/012/spec.md`, `specs/012/plan.md` y `specs/012/tasks.md`.
- [x] **T-02:** Aplicar correcciones Blocker/Major de accesibilidad y validación (`global.css`, `SiteHeader.module.css`, `useInquiryForm.ts`, `ProjectInquiryForm.tsx`, `ProjectInquiryForm.module.css`).
- [x] **T-03:** Aplicar mejoras de layout, contraste sobre 3D, targets táctiles e higiene CSS (`SiteHeader.tsx`, `ProjectsSection.module.css`, `UpcomingProjectsCard.module.css`, `ProcessSection.module.css`, `ContactSection.module.css`, `SiteFooter.module.css`, `ClientFieldsGroup.tsx`, `FormField.module.css`, `sceneChoreography.ts`).
- [x] **T-04:** Actualizar `tests/components/ProjectInquiryForm.test.tsx` y ejecutar `npm run typecheck`, `npm test` y `npm run build`.
- [x] **T-05:** Ejecutar pase obligatorio de refactorización modular centralizando `--header-offset`, `--color-reading-scrim` (en `dark` y `light`) e `INQUIRY_FIELD_ORDER` en `src/domain/inquiryForm.ts`, re-ejecutando `typecheck`, `test` y `build` en verde.
- [x] **T-06:** Marcar `specs/012/spec.md` y `specs/012/tasks.md` como completadas y actualizar `MEMORY.md`.
