# Spec 008 — Jerarquía y Ritmo Visual (Hero, Servicios, Proceso y Tipografía Técnica)

- **ID:** `008`
- **Tipo:** Aplicación Web (Refinamiento de diseño visual, arquitectura de información y tipografía)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Tras completar la `Spec 007`, todas las secciones principales comparten el mismo tratamiento visual de contenedores cerrados translúcidos (`--color-surface-glass` + `blur(14px)` + `--radius-md`), lo que aplana la jerarquía visual de la página:

1. El **Hero** acumula redundancia *above the fold*: el bloque *"Cómo trabajo"* repite las mismas 3 líneas que aparecen inmediatamente debajo en `#servicios`, y `OrbitalTelemetryCard` repite `Especialidad` y `Stack` además de mostrar el correo con color de acento sin ser interactivo.
2. En **`#servicios`**, una grilla simétrica `2×2` coloca al mismo nivel los 3 pilares de producto (*Aplicaciones web*, *Aplicaciones de escritorio*, *Software a medida*) y el diferencial transversal (*En el stack que prefieras*), cuyas tecnologías están ocultas dentro de un texto corrido difícil de escanear.
3. En **`#proceso`**, los 3 pasos vuelven a encerrarse en tarjetas glass idénticas a las de servicios, restando aire al fondo 3D.
4. Los datos técnicos reales (reloj `GMT-3`, numeración `01–03`, etiquetas de stack) usan la misma familia display que los títulos en lugar de una tipografía monoespaciada dedicada.

## 2. Objetivos

- Aligerar el **Hero** eliminando la repetición visual con `#servicios`, depurar `OrbitalTelemetryCard` con datos de alto valor y convertir su correo directo en un enlace `mailto:` real y accesible.
- Reestructurar **`#servicios`** en una grilla de **3 columnas** para los pilares de desarrollo y una **banda horizontal diferenciada** debajo para **"En el stack que prefieras"** con matriz de tecnologías escaneable y CTA hacia `#contacto` preseleccionando `stack`.
- Transformar **`#proceso`** en una **línea de tiempo abierta** (horizontal conectada en desktop, vertical conectada en móvil) sin cajas glass cerradas, creando contraste de ritmo visual entre `#servicios` y `#contacto`.
- Introducir **`IBM Plex Mono`** (`--font-mono`) exclusivamente para datos técnicos reales (reloj `GMT-3`, numeración secuencial `01–03` y etiquetas del stack).

## 3. No objetivos (fuera de alcance en Spec 008)

- Sección de Proyectos / Casos de estudio (planificada para `Spec 009`).
- Iconografía SVG CAD en tarjetas de servicio o coreografía 3D ligada al scroll (planificada para `Spec 010`).
- Favicon SVG y metadatos Open Graph / Twitter Card (planificada para `Spec 011`).

## 4. Requisitos funcionales

- **RF-01 (Hero despejado y telemetría accionable):**
  - `HeroSection` enfoca la columna principal en disponibilidad, titular `h1`, propuesta de valor y acciones (`Escribir sobre un proyecto` + `Copiar correo`), eliminando el bloque redundante *"Cómo trabajo"*.
  - `OrbitalTelemetryCard` muestra hechos no redundantes (`Ubicación`, `Modalidad`, `Respuesta`) y convierte el correo de contacto directo en un enlace `mailto:` real y navegable por teclado.
- **RF-02 (Arquitectura de 3 pilares + banda de stack en `#servicios`):**
  - `src/domain/services.ts` soporta grupos opcionales `stackGroups` validados y provee `partitionServiceOfferings` para separar pilares (`web`, `desktop`, `custom`) del diferencial transversal (`stack`).
  - `ServicesSection` renderiza los 3 pilares en grilla de 3 columnas (desktop) y el servicio `stack` en un componente `StackBand` de ancho completo con grupos de tecnologías escaneables y enlace que preselecciona `stack` en `#contacto`.
- **RF-03 (Línea de tiempo abierta en `#proceso`):**
  - `ProcessSection` presenta los 3 pasos (`01`, `02`, `03`) sobre un riel conectado abierto (horizontal en desktop, vertical en móvil), sin encajonar cada paso en tarjetas glass cerradas, preservando el enlace seguro a GitHub y el orden semántico `<ol>`.
- **RF-04 (Token tipográfico `--font-mono`):**
  - Cargar `IBM Plex Mono` (`400`, `500`) en `index.html`, definir `--font-mono` en `src/styles/tokens.css` y aplicarlo únicamente a la lectura del reloj/`GMT-3`, numeración `01–03` y etiquetas del stack.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.2 AA):** Contraste ≥ 4.5:1 en texto sobre el fondo 3D (modo oscuro y claro), foco visible en el enlace `mailto:` de la tarjeta de telemetría y en el CTA de `StackBand`, targets ≥ 44px en enlaces/botones interactivos.
- **RNF-02 (Retrocompatibilidad de contratos):** Preservar los contratos públicos existentes en `src/domain/profile.ts`, `src/domain/services.ts` y `HomePageProps`.
- **RNF-03 (Cero dependencias nuevas):** Solo React, TypeScript, CSS Modules y Google Fonts existentes en `index.html`.
- **RNF-04 (Modularidad SRP):** Componentes UI ≤ 150 líneas y pase obligatorio de refactorización modular tras pasar las pruebas.

## 6. Criterios de aceptación

- [x] **CA-01:** El Hero renderiza un único `h1`, propuesta, CTAs y tarjeta de telemetría sin el bloque duplicado *"Cómo trabajo"*, y el correo de `OrbitalTelemetryCard` es un enlace `mailto:` accesible.
- [x] **CA-02:** `domain/services` valida `stackGroups` y separa correctamente los 3 pilares del servicio `stack` mediante `partitionServiceOfferings`.
- [x] **CA-03:** `#servicios` muestra los 3 pilares y la banda horizontal `"En el stack que prefieras"` con tecnologías agrupadas y preselección operativa del chip `stack` en `#contacto`.
- [x] **CA-04:** `#proceso` renderiza la lista ordenada de 3 pasos en formato línea de tiempo abierta sin tarjetas glass cerradas y conserva el enlace a GitHub.
- [x] **CA-05:** `--font-mono` está disponible y aplicado a los datos técnicos definidos.
- [x] **CA-06:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
