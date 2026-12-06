---
name: sdd-workflow
description: >-
  Ejecuta el flujo de Spec-Driven Development (spec -> plan -> tasks -> implement -> refactor)
  en paginaWebPersonal respetando la constitución del proyecto y actualizando MEMORY.md.
---

# Flujo SDD — paginaWebPersonal

Usa esta skill cuando vayas a especificar, planificar o implementar una nueva iteración en **paginaWebPersonal**.

## Procedimiento obligatorio

1. **Leer contexto:** Revisa `AGENTS.md`, `MEMORY.md` y `docs/constitution.md`.
2. **Especificar (`spec.md`):** Define objetivos, no objetivos, requisitos funcionales/no funcionales y criterios de aceptación en `specs/<NNN>/spec.md`.
3. **Planificar (`plan.md`):** Diseña la arquitectura modular dentro de `src/`, contratos e interfaces y estrategia de pruebas en `specs/<NNN>/plan.md`.
4. **Desglosar (`tasks.md`):** Crea tareas pequeñas y verificables en `specs/<NNN>/tasks.md`, incluyendo siempre una tarea explícita de refactorización y modularización al final de la feature.
5. **Implementar y verificar:** Escribe código en `src/`, agrega pruebas en `tests/` y ejecútalas en verde.
6. **Refactorizar y modularizar (obligatorio tras cada feature):** Con las pruebas en verde, revisa todo el código nuevo y modificado para eliminar bloques monolíticos, extraer helpers/hooks/servicios/subcomponentes cohesivos bajo responsabilidad única (SRP) y preservar contratos públicos.
7. **Re-verificar y documentar:** Vuelve a ejecutar `typecheck`, pruebas completas y `build` tras refactorizar, marca `tasks.md` y actualiza `MEMORY.md`.
