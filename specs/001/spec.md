# Spec 001 — Base del Sitio Personal y Sección Hero Editorial

- **ID:** `001`
- **Tipo:** Aplicación Web
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-05

## 1. Resumen del problema

Un desarrollador Web Full-Stack freelancer necesita una presencia web propia que transmita rigor técnico y claridad comercial desde el primer segundo. Esta primera iteración establece los cimientos técnicos, el sistema visual minimalista/editorial y la sección Hero con propuesta de valor y llamadas a la acción, dejando el proyecto listo para crecer de forma incremental bajo Spec-Driven Development.

## 2. Objetivos

- Inicializar la arquitectura base en **React + TypeScript + Vite + Vitest** cumpliendo estrictamente las capas definidas en `docs/constitution.md`.
- Implementar una sección **Hero editorial en español** que comunique en pocos segundos la especialidad Full-Stack, la disponibilidad actual y las vías claras de contacto.
- Desacoplar todo el contenido personal (nombre, titular, disponibilidad, especialidades y enlaces) en un modelo tipado y validado en `src/domain/` y `src/data/` para facilitar su personalización sin tocar componentes de UI.
- Verificar reglas de dominio, renderizado, interacción y accesibilidad básica mediante pruebas automatizadas en `tests/`.

## 3. No objetivos (fuera de alcance en Spec 001)

Los siguientes módulos se abordarán en iteraciones posteriores (`specs/002/`, `specs/003/`, etc.):

- Catálogo detallado de servicios y proceso de trabajo (`Spec 002`).
- Portafolio filtrable de proyectos y páginas de casos de estudio (`Spec 002`).
- Formulario de contacto interactivo con envío a backend o servicio externo (`Spec 003`).
- Selector de tema claro/oscuro o soporte multilingüe ES/EN (`Spec 004`).

## 4. Requisitos funcionales

- **RF-01 (Navegación y marca personal):** El sitio debe mostrar un encabezado limpio con la identidad del freelancer, un indicador discreto de rol y una acción directa de contacto, además de un enlace de salto accesible (`Saltar al contenido principal`) visible al enfocar con teclado.
- **RF-02 (Hero — Propuesta de valor y disponibilidad):** La sección Hero debe renderizar:
  - Una insignia de estado de disponibilidad configurable (`available`, `limited`, `unavailable`) con etiqueta legible en español.
  - Un titular principal (`<h1>`) enfocado en desarrollo Web Full-Stack.
  - Una bajada editorial concisa que explique qué problema resuelve y para quién.
  - Una lista breve de pilares o especialidades técnicas (3–4 elementos) que respalden la propuesta de valor.
- **RF-03 (Llamadas a la acción — CTA):** El Hero debe ofrecer:
  - Un **CTA principal** de contacto directo (enlace validado `mailto:` o URL de agenda `https:`).
  - Un **CTA secundario** para copiar la dirección de correo al portapapeles con confirmación visual y accesible (`aria-live="polite"`) y manejo de fallback si la API del portapapeles no está disponible.
- **RF-04 (Bloque de credibilidad editorial):** El Hero debe incluir un resumen estructurado con datos clave configurables del freelancer (ubicación/zona horaria, modalidad de trabajo, enfoque técnico y tiempo estimado de respuesta).
- **RF-05 (Pie de página con canales directos):** El pie de página debe listar los enlaces profesionales configurados (p. ej. GitHub, LinkedIn, Email), asegurando `target="_blank"` y `rel="noopener noreferrer"` para enlaces externos, junto con una nota de derechos de autor.
- **RF-06 (Modelo de dominio y validación de contenido):** Los datos del perfil en `src/data/profile.ts` deben cumplir el contrato `FreelancerProfile` en `src/domain/profile.ts` y pasar por validaciones puras que verifiquen textos obligatorios, formato básico de correo y esquemas permitidos (`https:`, `mailto:`), rechazando esquemas inseguros (como `javascript:`).

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.1 AA):** Landmarks semánticos (`header`, `nav`, `main`, `section`, `footer`), jerarquía de encabezados con un único `<h1>`, contraste mínimo de 4.5:1 en texto normal, estados `:focus-visible` nítidos, soporte completo de teclado y respeto a `prefers-reduced-motion`.
- **RNF-02 (Dirección estética y responsive):** Estética minimalista profesional/editorial en español (superficies neutras cálidas, tipografía serif editorial para titulares combinada con sans-serif legible, jerarquía por espaciado y líneas sutiles), sin desbordamiento horizontal entre `320px` y `1440px+`.
- **RNF-03 (Rendimiento y seguridad):** Cero frameworks CSS pesados ni dependencias innecesarias; validación estricta de URLs y correos en la capa de dominio para evitar XSS mediante esquemas no seguros.
- **RNF-04 (Calidad y modularidad):** Cumplimiento estricto de `docs/constitution.md`, verificación de tipos `tsc --noEmit` sin errores y pruebas automatizadas en `tests/`.

## 6. Criterios de aceptación

- [x] **CA-01:** Dado un `FreelancerProfile` válido, cuando se renderiza la página principal, entonces se muestran exactamente un `<h1>`, la insignia de disponibilidad en español, la bajada editorial, el CTA principal, el CTA secundario, los pilares de especialidad y el bloque de datos clave.
- [x] **CA-02:** Dado el estado de disponibilidad configurado (`available`, `limited` o `unavailable`), cuando se consulta la función de dominio correspondiente y se renderiza la insignia, entonces se muestra la etiqueta y el tono visual exactos para ese estado.
- [x] **CA-03:** Dado un visitante que activa el CTA secundario de copiar correo, cuando la operación en el portapapeles tiene éxito, entonces el botón/región `aria-live="polite"` anuncia la confirmación en español y restablece su estado tras unos segundos; si el portapapeles falla, muestra un mensaje útil sin lanzar errores no controlados.
- [x] **CA-04:** Dado un perfil con campos obligatorios vacíos o un enlace con esquema inseguro (p. ej. `javascript:alert(1)`), cuando se valida en `src/domain/profile.ts`, entonces la validación falla de forma explícita y controlada devolviendo el detalle del error.
- [x] **CA-05:** Dado un enlace externo en el pie de página o CTA, cuando se inspecciona el DOM renderizado, entonces incluye `rel="noopener noreferrer"` y etiqueta accesible clara.
- [x] **CA-06:** Dado el código completo de la iteración, cuando se ejecutan `npm run typecheck`, `npm test` y `npm run build`, entonces todos los comandos finalizan con código de salida `0`.
