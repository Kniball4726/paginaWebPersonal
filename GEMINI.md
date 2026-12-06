# GEMINI.md — paginaWebPersonal

Instrucciones de workspace para **Antigravity** en el proyecto **paginaWebPersonal**.

## Reglas principales

- Aplica **Spec-Driven Development (SDD)**: no implementes nuevas funcionalidades sin especificación aprobada en `specs/<NNN>/spec.md`.
- Respeta la constitución técnica en `docs/constitution.md` y las pautas globales en `AGENTS.md`.
- Usa la skill `.agents/skills/sdd-workflow/SKILL.md` para guiar cada iteración (`spec` -> `plan` -> `tasks` -> `implement` -> `refactor`).
- **Refactorización y modularización obligatoria:** Tras implementar y pasar las pruebas de cada feature, refactoriza siempre el código nuevo y modificado para evitar archivos o funciones monolíticas, separar responsabilidades (SRP) y volver a verificar `typecheck`, pruebas y `build` en verde.
- Mantén el código en `src/`, las pruebas en `tests/` y registra decisiones relevantes en `MEMORY.md`.
