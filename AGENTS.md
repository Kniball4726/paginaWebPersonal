# AGENTS.md — paginaWebPersonal

Guía operativa para agentes de IA y colaboradores que trabajen en **paginaWebPersonal** siguiendo Spec-Driven Development (SDD).

## Principios de trabajo SDD

1. **Primero la especificación:** Ninguna funcionalidad se implementa sin una especificación aprobada en `specs/<NNN>/spec.md`.
2. **Constitución del proyecto:** Respetar siempre las reglas de arquitectura, calidad y estilo definidas en `docs/constitution.md`.
3. **Flujo obligatorio por iteración:**
   - Definir alcance y requisitos en `specs/<NNN>/spec.md`.
   - Diseñar la solución técnica en `specs/<NNN>/plan.md`.
   - Desglosar y ejecutar tareas verificables en `specs/<NNN>/tasks.md`.
   - Validar con pruebas automatizadas en `tests/`.
   - **Refactorizar y modularizar tras cada feature:** Antes de cerrar la iteración, ejecutar un pase dedicado de refactorización para evitar código monolítico, extraer módulos/componentes/helpers cohesivos (SRP) y re-ejecutar todas las verificaciones (`typecheck`, pruebas y `build`) en verde.
4. **Memoria viva:** Registrar decisiones clave, aprendizajes y contexto persistente en `MEMORY.md`.

## Estructura del repositorio

- `GEMINI.md`, `.agents/rules/` y `.agents/skills/`: reglas y skills nativas del workspace para Antigravity.
- `docs/constitution.md`: principios inmutables, stack y estándares técnicos.
- `specs/`: especificaciones numeradas secuencialmente (`001/`, `002/`, `003/`...).
- `tests/`: pruebas unitarias, de integración y aceptación.
- `src/`: código fuente del proyecto.
