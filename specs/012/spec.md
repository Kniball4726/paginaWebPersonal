# Spec 012 — Remediación de Auditoría UX/UI y Cumplimiento WCAG 2.2 AA

- **ID:** `012`
- **Tipo:** Aplicación Web (Accesibilidad WCAG 2.2 AA, ergonomía táctil, equilibrio visual y contraste sobre 3D)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

La auditoría UX/UI ejecutada en vivo (escritorio `1440×900`, ancho intermedio `~1061px`, móvil extremo `320×640`, modo oscuro/claro y navegación por teclado) detectó 8 hallazgos concretos:

1. **[Blocker — WCAG 2.4.11]** Falta `scroll-padding-top` en `html` y `.skipLink` usa `position: absolute`, causando que campos enfocados por teclado o validación queden ocultos detrás del header sticky (`66–72px`).
2. **[Major — WCAG 2.4.3 / 3.3.1]** `FIELD_ORDER` en `useInquiryForm.ts` quedó desfasado del orden visual del formulario, enfocando `Nombre completo` en vez de `Cuéntame sobre el proyecto` y dejando fuera de pantalla la alerta resumen de errores.
3. **[Major — Header]** Con 5 enlaces en navegación, `.role` se trunca con elipsis (`"Desarrollo Full-Stack y Software a Med..."`) incluso en escritorio `1440px`.
4. **[Major — Equilibrio vertical]** `UpcomingProjectsCard` se estira con un hueco vacío grande en `#proyectos`, y `.introColumn` desaparece dejando medio viewport vacío al avanzar por el formulario en `#contacto`.
5. **[Major — WCAG 1.4.3]** Las aristas del wireframe 3D cruzan directamente detrás de texto abierto en `#proceso` y `#contacto`, reduciendo contraste local.
6. **[Minor — Formulario]** `.twoColumns` carece de `align-items: start`, desalineando inputs cuando un error se envuelve a 2 líneas.
7. **[Minor — Móvil 320px]** `.githubLink` (`41.6px`) y los enlaces del footer (`40px`) quedan bajo el umbral recomendado de `44px`, y el placeholder de empresa se trunca.
8. **[Minor — Higiene CSS]** Regla muerta `.required` en `FormField.module.css`.

## 2. Objetivos

- Garantizar **WCAG 2.2 SC 2.4.11 (Focus Not Obscured)** mediante `scroll-padding-top` global y `.skipLink` con posicionamiento `fixed`.
- Alinear el orden de foco en errores con el orden visual del formulario (`ProjectFieldsGroup` → `ClientFieldsGroup`) y ubicar el resumen de errores en el punto de atención del usuario junto al botón de envío.
- Eliminar el truncamiento del header en escritorio y mejorar el equilibrio visual de `#proyectos` y `#contacto` mediante alineación `start` y paneles laterales `sticky` en escritorio.
- Proteger la legibilidad y contraste del texto abierto sobre la escena 3D en `#proceso` y `#contacto` sin reintroducir cajas cerradas.
- Corregir desalineación en `.twoColumns`, elevar todos los controles táctiles móviles a `>= 44px`, acortar el placeholder truncado y limpiar CSS sin uso.

## 3. No objetivos (fuera de alcance en Spec 012)

- Nuevas secciones, cambios de contenido comercial o nuevas dependencias externas.

## 4. Requisitos funcionales

- **RF-01 (Foco visible sin oclusión):** `html` define `scroll-padding-top: 5.5rem` y `.skipLink` usa `position: fixed` visible en `:focus` desde cualquier posición de scroll.
- **RF-02 (Orden de validación y resumen visible):** `FIELD_ORDER` refleja exactamente el orden visual (`developmentType`, `projectStage`, `timeline`, `preferredStack`, `projectDetails`, `clientName`, `clientEmail`, `company`), enfocando el primer campo inválido real y mostrando `.errorSummary` junto al bloque de envío.
- **RF-03 (Header limpio sin truncamiento):** Retirar la etiqueta truncada `.role` de la barra sticky (preservando la prop `role` opcional en `SiteHeaderProps` por retrocompatibilidad).
- **RF-04 (Equilibrio vertical sticky en `#proyectos` y `#contacto`):** `.asymmetricGrid` usa `align-items: start`, y tanto `UpcomingProjectsCard` (`> 960px`) como `.introColumn` (`> 920px`) utilizan `position: sticky; top: 5.5rem`.
- **RF-05 (Protección de contraste sobre 3D):** Ajustar profundidad (`cameraOffsetZ`) en `src/domain/sceneChoreography.ts` y aplicar un velo protector sutil sin bordes detrás del texto abierto en `#proceso` y `#contacto`.
- **RF-06 (Pulido de formulario, táctiles y CSS):** `align-items: start` en `.twoColumns`, `min-height: 2.75rem` (`44px`) en `.githubLink` (`#proceso`) y `.link` (`SiteFooter`), placeholder compacto en `ClientFieldsGroup` y eliminación de `.required` en `FormField.module.css`.

## 5. Requisitos no funcionales

- **RNF-01 (WCAG 2.2 AA):** Cumplimiento de 2.4.11, 2.4.3, 3.3.1, 1.4.3 y 2.5.8.
- **RNF-02 (Cero dependencias nuevas y retrocompatibilidad):** Sin romper interfaces públicas ni pruebas existentes.
- **RNF-03 (Modularidad SRP):** Pase obligatorio de refactorización modular y verificación completa (`typecheck`, `test`, `build`).

## 6. Criterios de aceptación

- [x] **CA-01:** `global.css` define `scroll-padding-top` y `.skipLink` usa `position: fixed`.
- [x] **CA-02:** Al enviar `#contacto` vacío, el foco pasa al primer campo inválido en orden visual (`Cuéntame sobre el proyecto` o `Stack` si está seleccionado `stack`) y se muestra el resumen de errores.
- [x] **CA-03:** El header no trunca texto en `1440px`, `UpcomingProjectsCard` no deja vacío vertical artificial y `.introColumn` acompaña el scroll del formulario en escritorio.
- [x] **CA-04:** Los textos de `#proceso` y `#contacto` mantienen contraste legible sobre la escena 3D en modo oscuro y claro.
- [x] **CA-05:** `.twoColumns` mantiene alineación ante errores multilínea, los enlaces de `#proceso` y footer alcanzan `44px` de alto y el placeholder de empresa no se corta en `320px`.
- [x] **CA-06:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
