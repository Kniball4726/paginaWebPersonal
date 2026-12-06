# Spec 017 — Formulario Presencial de Levantamiento de Requerimientos y Aceptación Inicial de Prototipo

- **ID:** `017`
- **Tipo:** Aplicación Web (Herramienta de levantamiento presencial, acta imprimible A4/PDF y firma dual)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Durante reuniones presenciales con clientes para iniciar un proyecto de software, falta un formulario estructurado que permita:
1. Registrar los datos completos del cliente y de la reunión.
2. Levantar ordenadamente la visión del proyecto, los primeros **Requerimientos Funcionales (`RF`)** con prioridad y los **Requerimientos No Funcionales (`RNF`)** críticos.
3. Documentar el alcance del **prototipo inicial** y contar con un **bloque de firmas** (digital en pantalla y/o manuscrita en papel al imprimir en A4/PDF) que deje constancia de la aceptación inicial del enfoque y los primeros requerimientos.

## 2. Objetivos

- Crear una vista dedicada y liviana (cargada de forma diferida) accesible mediante `?vista=levantamiento` (compatible con Render Static Site sin reglas de rewrite) y enlazada discretamente desde el pie de página (`"Acta presencial"`).
- Estructurar el acta presencial en bloques claros y completos:
  1. **Datos de la reunión y del cliente** (código de acta, fecha, lugar, nombre, cargo, empresa, correo, teléfono/WhatsApp, referente secundario).
  2. **Contexto, tipo de software y alcance** (tipos de solución, problema actual, objetivo principal, usuarios/roles y fuera de alcance inicial).
  3. **Requerimientos Funcionales (`RF-01`, `RF-02`, ...)** dinámicos con prioridad (`Alta`, `Media`, `Baja`) y botones para agregar/quitar ítems.
  4. **Requerimientos No Funcionales (`RNF`)** con selección rápida (plataforma/despliegue, seguridad/roles, rendimiento/volumen, integraciones y stack).
  5. **Prototipo inicial, plazos e insumos del cliente**.
  6. **Cláusula de aceptación inicial del prototipo** y **doble bloque de firmas** (**Cliente** y **Gregory Rodriguez**) con **pad de firma táctil/mouse en `<canvas>`** más campos de aclaración, DNI/cargo y fecha.
- Incluir acciones prácticas para reunión: **Imprimir / Guardar PDF** (con hoja `@media print` en formato A4 limpia sobre fondo blanco), **Copiar acta en Markdown** (lista para crear `specs/001/spec.md`) y **Limpiar acta**.

## 3. No objetivos (fuera de alcance en Spec 017)

- Firma electrónica certificada con validez notarial o almacenamiento en base de datos externa (el acta se exporta en PDF/impresión o Markdown localmente en el dispositivo).
- Dependencias externas para generación de PDF o firma (todo con `<canvas>`, `window.print()` y `@media print` nativos).

## 4. Requisitos funcionales

- **RF-01 (Enrutamiento sin backend):** `src/domain/viewRoute.ts` resuelve `?vista=levantamiento` (y `#levantamiento`) hacia la vista `DiscoverySheetPage` cargada con `React.lazy` sin penalizar el bundle inicial de `HomePage`.
- **RF-02 (Datos de reunión y cliente):** Campos accesibles (`font-size: 1rem`) para código de acta, fecha, lugar, modalidad, nombre, cargo, empresa, correo, teléfono y referente secundario.
- **RF-03 (Alcance, RF dinámicos y RNF estructurados):** Permitir seleccionar múltiples tipos de solución, editar/agregar/eliminar requerimientos funcionales numerados (`RF-01`, `RF-02`, ...), marcar RNF clave (offline, LAN/nube, RBAC, backups, integraciones) y detallar restricciones de rendimiento/stack.
- **RF-04 (Aceptación inicial del prototipo y firma dual):** Incluir cláusula clara de conformidad inicial + dos pads `<SignaturePad>` (Cliente y Desarrollador) operables con mouse/lápiz/táctil (`PointerEvent`), botón `"Limpiar firma"`, y campos de aclaración, DNI/cargo y fecha listos tanto para firma en pantalla como en papel impreso.
- **RF-05 (Exportación y modo impresión A4):** Botón `"Imprimir / Guardar PDF"` (`window.print()`) con `@media print` en A4 blanco de alto contraste, y botón `"Copiar acta en Markdown"` mediante `formatDiscoveryBriefMarkdown` + `copyTextToClipboard` con confirmación `aria-live="polite"`.
- **RF-06 (Acceso discreto en footer):** Añadir enlace `"Acta presencial"` (`?vista=levantamiento`) en `SiteFooter` sin recargar el header público.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.2 AA):** Labels explícitos sobre todos los controles, `font-size: 1rem` en inputs, targets táctiles `>= 44px`, contraste `>= 4.5:1` en modo oscuro/claro e impresión, foco visible.
- **RNF-02 (Rendimiento y cero dependencias nuevas):** `DiscoverySheetPage` en chunk separado vía `React.lazy`, cero librerías nuevas.
- **RNF-03 (Modularidad SRP):** Componentes UI ≤ 150 líneas y pase obligatorio de refactorización modular.

## 6. Criterios de aceptación

- [x] **CA-01:** `resolveAppView` detecta `?vista=levantamiento` y `#levantamiento`, y la landing principal sigue renderizando `HomePage` por defecto con el enlace `"Acta presencial"` en el footer.
- [x] **CA-02:** `DiscoverySheetPage` permite completar datos del cliente, agregar/quitar requerimientos funcionales (`RF-01`, `RF-02`, ...), marcar RNF, completar aceptación del prototipo y firmar/limpiar en ambos bloques de firma.
- [x] **CA-03:** `formatDiscoveryBriefMarkdown` genera un documento Markdown estructurado con datos del cliente, alcance, tabla de `RF`, `RNF`, prototipo y estado de firmas, y el botón `"Copiar acta en Markdown"` lo copia anunciando confirmación en `aria-live`.
- [x] **CA-04:** Los estilos `@media print` ocultan controles de interfaz/escena 3D y generan una hoja A4 blanca legible con los recuadros de firma intactos.
- [x] **CA-05:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
