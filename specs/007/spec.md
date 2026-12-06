# Spec 007 — Experiencia Interactiva con Clientes, Asistente de Consulta y Mejoras UX/WCAG 2.2

- **ID:** `007`
- **Tipo:** Aplicación Web (Optimización UX, interacción con clientes y accesibilidad WCAG 2.2 AA)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

La auditoría UX realizada sobre la `Spec 006` identificó cinco oportunidades de mejora de alto impacto para convertir visitas en conversaciones reales con clientes: inconsistencia entre CTAs principales (`mailto:` vs `#contacto`), ausencia de un servicio de envío directo configurable, fricción en el selector tradicional del formulario, falta de contexto de proceso antes de pedir datos y ajustes finos de WCAG 2.2 AA (inputs `16px` para iOS, contraste de bordes transparentes ≥ 3:1, `onBlur`, resumen de errores e indicador de sección activa).

## 2. Objetivos

- Evolucionar el formulario transparente en `#contacto` hacia un **Asistente Rápido de Consulta** con chips interactivos accesibles (`radiogroup`) para **tipo de desarrollo**, **etapa del proyecto** y **plazo estimado**, mostrando un resumen dinámico del compromiso de respuesta.
- Introducir un servicio desacoplado de envío (`src/services/inquiryDelivery.ts`) que soporte **envío directo en 1 clic** cuando exista `VITE_INQUIRY_ENDPOINT` (Formspree/Web3Forms/API) con estados `submitting` / `sent` / `error` y degradación transparente a confirmación + `mailto:` + copiar resumen cuando no haya endpoint configurado.
- Unificar los CTAs principales del Hero y del Header hacia `#contacto` para mantener un único flujo consistente.
- Añadir una sección concisa **Proceso en 3 pasos (`#proceso`)** antes de `#contacto` con enlace directo a GitHub para reforzar confianza antes de solicitar datos.
- Aplicar mejoras WCAG 2.2 AA: `font-size: 1rem` (`16px`) en controles de formulario, contraste de bordes ≥ 3:1 (WCAG 1.4.11), validación en `onBlur` + resumen de errores al enviar, marcado exclusivo de campos opcionales (minoría) e indicador de sección activa (`aria-current="location"`) en la navegación.

## 3. No objetivos (fuera de alcance en Spec 007)

- Credenciales hardcodeadas de servicios externos o números telefónicos inventados (todo endpoint o canal externo es configurable en `src/data/profile.ts` o `.env`).
- Chat en vivo con WebSockets o widgets externos pesados.

## 4. Requisitos funcionales

- **RF-01 (Unificación de CTAs a `#contacto`):** El CTA principal en `src/data/profile.ts` debe apuntar a `#contacto` (manteniendo `"Copiar correo"` en Hero y `mailto:` en el pie de página).
- **RF-02 (Sección Proceso en 3 pasos `#proceso`):** Mostrar una secuencia clara de 3 pasos (`01`, `02`, `03`) entre `#servicios` y `#contacto` explicando qué sucede desde la consulta hasta la puesta en producción, con enlace seguro a GitHub.
- **RF-03 (Asistente interactivo con chips accesibles):** Reemplazar el `<select>` por grupos de opciones táctiles (`<fieldset>` + `<input type="radio">` accesibles con altura ≥ 44px) para:
  - `developmentType`: `web`, `desktop`, `custom`, `stack`
  - `projectStage`: `new` (Idea desde cero), `existing` (Mejorar o escalar existente), `team` (Sumarme a un equipo)
  - `timeline`: `urgent` (Este mes), `quarter` (1 a 3 meses), `exploring` (Solo explorando)
- **RF-04 (Validación mejorada y WCAG 2.2):**
  - Validar al salir de un campo editado (`onBlur`), en vivo tras error (`onDynamic`) y mostrar resumen de errores accesible al fallar el submit.
  - Marcar únicamente los campos opcionales (`(opcional)`), manteniendo `aria-required` / `required` semántico en los obligatorios.
  - Fijar `1rem` (`16px`) en todos los controles y bordes de contraste ≥ 3:1 sobre el fondo 3D transparente en ambos modos.
- **RF-05 (Servicio de envío serverless con fallback seguro):** `src/services/inquiryDelivery.ts` envía JSON vía `POST` cuando hay endpoint configurado y devuelve `{ mode: 'remote', ok: true | false }`; si no hay endpoint o falla la red, habilita de forma transparente el envío asistido (`mailto:` + copiar resumen).
- **RF-06 (Ubicación activa en navegación):** `SiteHeader` y `MobileNavDrawer` destacan la sección visible actualmente con `aria-current="location"` mediante `useActiveSection`.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.2 AA):** Operación total por teclado en los grupos de chips (flechas/Tab), `aria-current="location"`, contraste ≥ 4.5:1 en texto y ≥ 3:1 en bordes de controles, targets táctiles ≥ 44px.
- **RNF-02 (Cero dependencias nuevas):** Implementado únicamente con React, TypeScript, CSS Modules y APIs web estándar (`fetch`, `IntersectionObserver`).
- **RNF-03 (Modularidad):** Pase obligatorio de refactorización modular manteniendo componentes UI ≤ 150 líneas y contratos limpios.

## 6. Criterios de aceptación

- [x] **CA-01:** Dado el perfil real en `src/data/profile.ts`, entonces `primaryCta.href` apunta a `#contacto`.
- [x] **CA-02:** Dado el formulario interactivo, cuando el usuario selecciona chips de tipo de desarrollo, etapa y plazo, entonces el resumen dinámico y los datos validados reflejan exactamente esas selecciones.
- [x] **CA-03:** Dado un campo obligatorio tocado y dejado inválido en `onBlur`, o un envío con errores, entonces se muestra feedback inline y resumen de errores al enviar sin bloquear corrección dinámica.
- [x] **CA-04:** Dado un adaptador de envío remoto exitoso o fallido en `src/services/inquiryDelivery.ts`, entonces `ProjectInquiryForm` maneja estados de carga, confirmación remota y fallback seguro ante error de red.
- [x] **CA-05:** Dada `HomePage` renderizada, entonces se muestran `#proceso` (3 pasos), `#contacto` con chips interactivos, enlace a `#proceso` en navegación y preselección funcionando desde `#servicios`.
- [x] **CA-06:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
