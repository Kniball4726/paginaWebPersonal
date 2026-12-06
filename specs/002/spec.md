# Spec 002 — Rediseño Futurista de Precisión Óptica y Botón de Dark Mode

- **ID:** `002`
- **Tipo:** Aplicación Web (Evolución visual y funcionalidad de tema)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-05

## 1. Resumen del problema

La iteración `001` estableció una base editorial funcional, pero el titular solicita evolucionar el sitio personal hacia una identidad **futurista distintiva** acompañada de un **botón interactivo de modo oscuro (Dark Mode)** que permita alternar de forma inmediata, accesible y persistente entre tema oscuro y tema claro.

## 2. Objetivos

- Transformar la dirección visual del sitio hacia un **futurismo arquitectónico / de precisión óptica** (evitando clichés genéricos neón/cyberpunk, etiquetas en mayúsculas innecesarias y tarjetas repetitivas), manteniendo claridad profesional para clientes Full-Stack.
- Implementar un **botón de Dark Mode / Light Mode** en el encabezado con estado accesible (`aria-pressed`), icono semántico, persistencia en `localStorage`, detección inicial de `prefers-color-scheme` y aplicación temprana en `index.html` para evitar destellos visuales (FOUC).
- Incorporar un punto focal distintivo en el Hero: un panel de **telemetría profesional** con trazado orbital geométrico que responde a la polaridad del tema y muestra la **hora local en vivo de Argentina (GMT-3)** junto con los datos clave del freelancer.
- Mantener el 100% de los requisitos y contratos de `Spec 001` (validación de perfil, copia de correo con `aria-live`, enlaces externos seguros y accesibilidad WCAG 2.1 AA).

## 3. No objetivos (fuera de alcance en Spec 002)

- Animaciones continuas pesadas (WebGL/Three.js o partículas que degraden rendimiento o distraigan la lectura).
- Catálogo de proyectos o formulario de contacto con envío a servidor (reservados para `Spec 003`).
- Selector de más de dos temas o temas personalizados por el usuario.

## 4. Requisitos funcionales

- **RF-01 (Botón de Dark Mode en encabezado):** El encabezado debe incluir un control interactivo (`<button type="button">`) que alterne entre modo oscuro (`dark`) y modo claro (`light`), mostrando texto claro en español y estado accesible (`aria-pressed`), además de sincronizar el atributo `data-theme` en `document.documentElement`.
- **RF-02 (Resolución y persistencia del tema):** Al cargar la aplicación:
  - Si existe un valor válido (`dark` o `light`) en `localStorage`, debe respetarse.
  - Si no existe preferencia guardada, debe respetarse `prefers-color-scheme: dark` del sistema (o `dark` como tema futurista por defecto si no hay preferencia explícita de modo claro).
  - Cualquier cambio del usuario debe persistirse de forma segura sin lanzar errores si `localStorage` no está disponible.
- **RF-03 (Dirección visual futurista dual):** Ambos modos (`dark` obsidiana óptica con acento cian de precisión y `light` porcelana titanio con acento cobalto) deben definir tokens completos de superficie, bordes, tinta, cuadrícula de fondo y foco visible con contraste WCAG AA (≥ 4.5:1).
- **RF-04 (Tipografía y redacción intencional):** Utilizar tipografía geométrica contemporánea (`Space Grotesk` + `IBM Plex Sans`) con `tabular-nums` para indicadores numéricos, redacción en formato oración (sin etiquetas ALL-CAPS decorativas ni flechas añadidas a botones) y CTA en voz activa.
- **RF-05 (Panel de telemetría orbital con hora local de Argentina):** El bloque lateral del Hero debe presentar un motivo SVG orbital limpio, la hora local actual en Argentina (`America/Argentina/Buenos_Aires`, GMT-3), los datos clave del perfil y el correo directo.
- **RF-06 (Preservación de contratos Spec 001):** Deben seguir operando validación de perfil, insignia de disponibilidad, CTA principal, copia de correo al portapapeles con confirmación en `aria-live="polite"`, skip link y pie de página con `rel="noopener noreferrer"`.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.1 AA en ambos temas):** Contraste ≥ 4.5:1 en modo oscuro y modo claro, `:focus-visible` nítido, operación total por teclado y respeto estricto a `prefers-reduced-motion`.
- **RNF-02 (Rendimiento y cero dependencias innecesarias):** Sin librerías externas nuevas; toda la estética futurista y el motivo orbital se resuelven con CSS moderno, tokens y SVG ligero.
- **RNF-03 (Modularidad y regla post-feature):** Lógica pura de tema y reloj en `src/domain/`, almacenamiento en `src/services/`, hooks en `src/hooks/` y componentes pequeños (≤ 150 líneas) en `src/components/`, seguido de pase de refactorización modular obligatorio.

## 6. Criterios de aceptación

- [x] **CA-01:** Dado un usuario que abre el sitio, cuando pulsa el botón de cambio de tema en el encabezado, entonces el atributo `data-theme` de `<html>` cambia entre `dark` y `light`, se actualiza el estado `aria-pressed` y se guarda la preferencia en `localStorage`.
- [x] **CA-02:** Dada una preferencia previa guardada en `localStorage` (o preferencia del sistema `prefers-color-scheme`), cuando se inicializa el tema mediante la capa de dominio/hook, entonces se resuelve el tema esperado sin errores aunque el almacenamiento esté bloqueado.
- [x] **CA-03:** Dado una fecha/hora válida, cuando se formatea mediante `src/domain/clock.ts`, entonces se obtiene la hora en formato `HH:MM` correspondiente a la zona horaria de Argentina (`GMT-3`).
- [x] **CA-04:** Dado el sitio renderizado en `HomePage`, entonces se muestra el panel de telemetría profesional con la hora local de Argentina, los datos clave, el botón de tema funcional y todas las funcionalidades de `Spec 001` intactas.
- [x] **CA-05:** Dado el código refactorizado al cierre de la iteración, cuando se ejecutan `npm run typecheck`, `npm test` y `npm run build`, entonces todos terminan con código `0`.
