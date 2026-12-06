# Spec 004 — Servicios de Desarrollo (Web, Escritorio, Software a Medida y Stack Adaptable)

- **ID:** `004`
- **Tipo:** Aplicación Web (Expansión de propuesta de valor y sección de servicios)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Hasta la `Spec 003`, el sitio personal presentaba a Gregory Rodriguez enfocado únicamente en desarrollo web. El titular desea comunicar explícitamente que también desarrolla **aplicaciones de escritorio**, **software a medida** y trabaja **en el stack tecnológico que el cliente o proyecto prefiera**.

## 2. Objetivos

- Actualizar la propuesta de valor en el Hero y la ficha profesional (`src/data/profile.ts`) para reflejar el alcance real: web, escritorio, software a medida y adaptabilidad de stack.
- Añadir una nueva sección modular **Servicios (`#servicios`)** que detalle con claridad las cuatro áreas de desarrollo (Aplicaciones web, Aplicaciones de escritorio, Software a medida y Desarrollo en el stack que prefieras), con entregables concretos y un enlace de consulta directa pre-configurado por servicio.
- Mantener la estética futurista de precisión óptica (claro/oscuro) sobre el fondo 3D Three.js sin recargar el diseño ni introducir dependencias externas.
- Respaldar el catálogo con contratos puros y validaciones en `src/domain/services.ts` y pruebas automatizadas en `tests/`.

## 3. No objetivos (fuera de alcance en Spec 004)

- Formulario con envío a backend o cotizador interactivo con precios.
- Portafolio de casos de estudio individuales (reservado para una iteración futura).

## 4. Requisitos funcionales

- **RF-01 (Actualización del Hero y perfil):** `src/data/profile.ts` debe comunicar en el rol, titular, subtítulo, pilares de trabajo y ficha profesional que el servicio abarca aplicaciones web, aplicaciones de escritorio, software a medida y flexibilidad de stack.
- **RF-02 (Navegación hacia Servicios):** `SiteHeader` debe incluir un enlace de navegación accesible `"Servicios"` apuntando a `#servicios`.
- **RF-03 (Sección de Servicios — 4 líneas de desarrollo):** La sección `#servicios` debe mostrar las cuatro líneas de oferta:
  - **Aplicaciones web**
  - **Aplicaciones de escritorio**
  - **Software a medida**
  - **En el stack que prefieras**
  Cada tarjeta debe presentar título, descripción clara en español, lista de alcances/entregables concretos y una acción directa (`mailto:`) con asunto específico para consultar por ese servicio.
- **RF-04 (Modelo de dominio y validación del catálogo):** Los servicios deben residir en `src/data/services.ts`, cumplir el contrato `ServiceOffering` en `src/domain/services.ts` y validarse mediante `validateServiceCatalog` / `assertValidServiceCatalog` (sin títulos vacíos, ids duplicados ni entregables vacíos).
- **RF-05 (Coherencia visual dual y 3D):** Las tarjetas de servicio deben usar superficies translúcidas calibradas con los tokens `--color-surface-glass` y `--color-border-strong` para mantener contraste WCAG AA (≥ 4.5:1) sobre el fondo 3D tanto en modo oscuro como en modo claro.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.1 AA):** Jerarquía semántica (`<h2>` para la sección, `<h3>` para cada servicio), enlaces con contexto claro, foco visible y layout responsive de 1 a 2 columnas sin desbordamiento horizontal desde 320px.
- **RNF-02 (Cero dependencias nuevas):** Todo implementado sobre el stack actual sin librerías adicionales.
- **RNF-03 (Modularidad y regla post-feature):** Dominio puro en `src/domain/services.ts`, datos en `src/data/services.ts`, componentes cohesivos (≤ 150 líneas) en `src/components/services/` y pase obligatorio de refactorización modular.

## 6. Criterios de aceptación

- [x] **CA-01:** Dado el catálogo real `serviceOfferings`, cuando se valida en `src/domain/services.ts`, entonces pasa la validación y contiene las 4 categorías (`web`, `desktop`, `custom`, `stack`).
- [x] **CA-02:** Dado un catálogo inválido (id duplicado, título vacío o sin entregables), cuando se valida con `validateServiceCatalog`, entonces devuelve `{ valid: false, errors }` con detalles claros.
- [x] **CA-03:** Dado un servicio y un correo válido, cuando se invoca `buildServiceInquiryHref`, entonces devuelve un enlace `mailto:` codificado con el asunto correspondiente al servicio.
- [x] **CA-04:** Dada la página `HomePage` renderizada, entonces el encabezado enlaza a `#servicios`, la sección muestra los 4 servicios (incluyendo aplicaciones de escritorio, software a medida y stack a elección) con sus enlaces `mailto:` y el Hero refleja la oferta ampliada.
- [x] **CA-05:** Dado el código refactorizado al cierre de la iteración, cuando se ejecutan `npm run typecheck`, `npm test` y `npm run build`, entonces todos finalizan con código `0`.
