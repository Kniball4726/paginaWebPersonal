# Regla de Workspace SDD — paginaWebPersonal

- Todo cambio no trivial debe estar respaldado por `specs/<NNN>/spec.md`, `plan.md` y `tasks.md`.
- Respeta siempre los principios técnicos y de arquitectura definidos en `docs/constitution.md`.
- Mantén el código fuente modular dentro de `src/` y respaldado por pruebas en `tests/`.
- **Refactorización y modularización obligatoria tras cada feature:** Al finalizar cualquier funcionalidad o iteración (con las pruebas en verde), realiza siempre un pase dedicado de refactorización para dividir código extenso o monolítico en módulos, hooks, servicios y componentes cohesivos (SRP), respetando los límites de `docs/constitution.md` y volviendo a ejecutar `typecheck`, pruebas y `build` en verde antes de darla por terminada.
- Registra decisiones arquitectónicas y aprendizajes relevantes en `MEMORY.md`.
