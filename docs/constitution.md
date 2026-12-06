# Constitución del Proyecto — paginaWebPersonal

Este documento define las reglas no negociables de diseño, calidad y arquitectura para **paginaWebPersonal**.

## 1. Propósito y alcance

- **Tipo de desarrollo:** Aplicación Web (sitio personal profesional de freelancer).
- **Visión:** Construir una página web personal de desarrollo de software (aplicaciones web, aplicaciones de escritorio y software a medida en el stack que requiera cada proyecto) con estética futurista de precisión óptica (soporte dual claro/oscuro) en español que comunique claramente la propuesta de valor, servicios y canales de contacto.
- **Usuarios objetivo:** Potenciales clientes (startups, pymes y equipos de producto), recruiters técnicos y colaboradores que buscan contratar desarrollo web, de escritorio o software a medida.

## 2. Stack tecnológico y estándares

- **Lenguaje / Runtime:** TypeScript (modo `strict`) sobre Node.js v26+ (`npm`).
- **Framework y Build:** React 19 + Vite (ESM).
- **Estilos:** CSS moderno nativo con Design Tokens (`CSS Custom Properties`) y `CSS Modules` (`*.module.css`) para garantizar ligereza, control editorial y cero dependencias visuales innecesarias.
- **Carpeta de código fuente:** `src/`
- **Carpeta de pruebas:** `tests/`
- **Convenciones de código:**
  - Tipado estricto (`tsc --noEmit`) sin uso de `any` implícito ni explícito.
  - Principio de responsabilidad única (SRP): componentes de UI puros y concisos (referencia <= 150 líneas por componente).
  - Nombres de dominio y contratos explícitos en TypeScript; contenido e interfaz en español (ES).
  - Pase obligatorio de refactorización modular después de que las pruebas pasen en verde.
- **Ejecución de pruebas:** Pruebas unitarias y de integración en `tests/` mediante Vitest + React Testing Library + `@testing-library/jest-dom` (`jsdom`).

## 3. Reglas de arquitectura

- **Capas y flujo unidireccional de dependencias** dentro de `src/`:
  - `src/domain/`: Tipos, modelos de dominio y reglas/validaciones puras (sin dependencias de React ni del DOM).
  - `src/data/` y `src/services/`: Fuentes de contenido tipadas y servicios/adaptadores que implementan contratos de `domain`.
  - `src/hooks/`: Hooks reutilizables de estado y coordinación de UI.
  - `src/components/`: Componentes de presentación puros, accesibles y reutilizables.
  - `src/pages/`: Composición de páginas y layout principal.
  - `src/styles/`: Tokens visuales duales (tipografía, paleta claro/oscuro, espaciado), reset accesible y estilos base.
- Separación estricta entre estado/lógica de dominio, acceso a datos y componentes de presentación reutilizables.
- Interfaces explícitas y módulos pequeños, cohesivos y testeables.
- **Refactorización y modularización obligatoria post-feature (anti-monolito):**
  - Ninguna feature se considera terminada sin un pase explícito de refactorización una vez que sus pruebas pasan en verde.
  - Evitar archivos y funciones monolíticas: dividir toda unidad que acumule múltiples responsabilidades (estado, lógica de dominio, acceso a datos y presentación) en módulos pequeños y cohesivos (referencia: componentes UI <= 150 líneas, funciones enfocadas en una única tarea).
  - Preservar contratos públicos y volver a ejecutar `typecheck`, pruebas completas y `build` después de refactorizar.
- Prohibido introducir dependencias externas sin justificarlas en `plan.md`.
- Accesibilidad y rendimiento como requisitos de primer nivel (HTML semántico, foco visible, contraste WCAG AA y respeto por `prefers-reduced-motion`).

## 4. Criterios de calidad y definición de terminado (DoD)

- [ ] Requisitos funcionales y no funcionales de `spec.md` cubiertos al 100%.
- [ ] Verificación de tipos (`npm run typecheck`) y compilación de producción (`npm run build`) exitosas.
- [ ] Pruebas automatizadas en `tests/` pasando en verde (`npm test`).
- [ ] Pase de refactorización modular completado manteniendo contratos y pruebas en verde.
- [ ] Accesibilidad básica verificada (landmarks, jerarquía de encabezados, atributos ARIA cuando corresponda, contraste y teclado).
- [ ] `specs/<NNN>/tasks.md` y `MEMORY.md` actualizados con decisiones relevantes.
