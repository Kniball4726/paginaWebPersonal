# Spec 015 — Divulgación Progresiva en `#proyectos` y Pulido UX/UI Final

- **ID:** `015`
- **Tipo:** Aplicación Web (Optimización de densidad visual, divulgación progresiva y pulido WCAG 2.2 AA)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

La auditoría `/ux-designer` realizada sobre el build real de `Spec 014` confirmó cero `Blockers`, pero detectó 1 hallazgo `Major` y 3 `Minor`:

1. **[Major — Densidad en `#proyectos`]** Las 3 tarjetas de proyectos en columnas de `340px` alcanzan `1296px` de alto (`1,44×` la pantalla de `900px`), impidiendo escanear una tarjeta completa de un vistazo y provocando expansión innecesaria.
2. **[Minor — Resumen de errores en `320×640`]** Al enfocar `#inquiry-project-details` en móvil `320px`, la alerta resumen ubicada encima del botón queda `352px` fuera de pantalla por debajo del viewport.
3. **[Minor — Contraste y bordes del scrim]** En modo claro, el fondo rectangular de `.stepBody` en `#proceso` recorta la grilla 3D con bordes rectos visibles, mientras que los subtítulos `.intro` de `#proyectos` y `#proceso` carecen de respaldo suave sobre aristas 3D.
4. **[Minor — Placeholders en `320px`]** Dos placeholders (`Empresa o proyecto` y `Stack o tecnologías preferidas`) se cortan a la derecha en `227px` de ancho útil.

## 2. Objetivos

- Aplicar **divulgación progresiva** mediante `<details>`/`<summary>` nativo en `FeaturedProjectCard` para que las 3 tarjetas de `#proyectos` muestren de entrada esquema SVG, estado/año, título, resumen, stack y botones (~`540–600px` de alto, visibles completas de un vistazo), revelando *Desafío*, *Solución* e *Hitos técnicos* bajo demanda y de forma independiente por tarjeta (`align-items: start`).
- Reubicar la alerta `.errorSummary` inmediatamente encima de los campos de texto del formulario (`preferredStack` / `projectDetails`) para que permanezca visible junto al primer campo inválido tanto en escritorio como en móvil `320×640`.
- Sustituir los rectángulos duros del velo de lectura por un `radial-gradient` difuminado sin bordes rectos en `.stepBody` y proteger suavemente `.header` de `#proyectos` y `#proceso`.
- Acortar los 2 placeholders para lectura completa en `320px`.

## 3. No objetivos (fuera de alcance en Spec 015)

- Chatbots, backends nuevos o cambios en el contenido comercial de los 3 proyectos.

## 4. Requisitos funcionales

- **RF-01 (Divulgación progresiva nativa en `FeaturedProjectCard`):** Envolver *Desafío*, *Solución* e *Hitos técnicos* en un bloque `<details>` nativo con `<summary>` accesible (`min-height: 2.75rem`, indicador visual de expansión, etiqueta `"Ver arquitectura y detalles técnicos"`), usando `align-items: start` en `.threeColumnGrid` para que abrir una tarjeta no estire las vecinas.
- **RF-02 (Resumen de errores visible en `320px` y `1440px`):** Renderizar `.errorSummary` (`role="alert"`) mediante un slot `errorSummary` en `ProjectFieldsGroup`, inmediatamente sobre los campos de texto (`preferredStack` y `projectDetails`).
- **RF-03 (Scrim radial orgánico sin bordes duros):** Aplicar `radial-gradient` suave en `.stepBody` (`ProcessSection`) y respaldo sutil en `.header` de `#proceso` y `#proyectos`.
- **RF-04 (Placeholders legibles en `320px`):** Actualizar los placeholders a `"Ej. Estudio Norte"` y `"Ej. React, Python, .NET, Go"`.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.2 AA):** `<details>`/`<summary>` totalmente operable por teclado (`Enter`/`Space`), target táctil `>= 44px`, sin duplicar `role="alert"`.
- **RNF-02 (Cero dependencias nuevas):** Solo HTML nativo, React, TypeScript y CSS Modules.
- **RNF-03 (Modularidad SRP):** Componentes ≤ 150 líneas y pase obligatorio de refactorización modular.

## 6. Criterios de aceptación

- [x] **CA-01:** `FeaturedProjectCard` muestra esquema, estado, año, título, resumen, stack, botón expansible `"Ver arquitectura y detalles técnicos"` y acciones; al abrir `<details>`, revela *Desafío*, *Solución* e *Hitos técnicos*.
- [x] **CA-02:** `.threeColumnGrid` usa `align-items: start` para evitar estiramiento cruzado al expandir una tarjeta.
- [x] **CA-03:** El resumen de errores en `ProjectInquiryForm` se renderiza junto a los campos de texto (`preferredStack`/`projectDetails`) sin duplicar `role="alert"`.
- [x] **CA-04:** Los placeholders de `ClientFieldsGroup` y `ProjectFieldsGroup` son concisos para `320px`, y los velos de lectura usan gradiente radial suave sin cortes rectangulares.
- [x] **CA-05:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
