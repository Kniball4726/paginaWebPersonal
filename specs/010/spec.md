# Spec 010 — Sección de Trabajo Destacado y Proyectos (`#proyectos`)

- **ID:** `010`
- **Tipo:** Aplicación Web (Prueba técnica tangible, arquitectura de portafolio y navegación)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Hasta la `Spec 009`, el sitio comunica claramente servicios, proceso y contacto, pero carece de una sección dedicada de **trabajo tangible** donde clientes y recruiters puedan ver evidencia concreta de arquitectura, decisiones técnicas y acceso directo al repositorio personal (`https://github.com/kniball4726`). Al mismo tiempo, como actualmente el titular está trabajando principalmente en su repositorio personal, la sección debe ser **100% honesta** (sin clientes ni métricas inventadas) y quedar lista para crecer agregando nuevos proyectos en un único archivo de datos.

## 2. Objetivos

- Incorporar la sección **`#proyectos`** entre `#servicios` y `#proceso`, conectada a la navegación principal, menú móvil, `useActiveSection` y coreografía 3D (`sceneChoreography.ts`).
- Definir un contrato tipado y validado en `src/domain/projects.ts` + catálogo desacoplado en `src/data/projects.ts` que permita sumar futuros proyectos editando solo datos.
- Mostrar el **caso técnico real destacado** (*Sitio personal y sistema de diseño óptico*) con esquema visual SVG propio, bloque *Desafío → Solución*, hitos técnicos, stack en `--font-mono`, enlace seguro a `https://github.com/kniball4726` y CTA `"Construyamos algo similar"` que preselecciona la categoría en `#contacto`.
- Acompañar el caso destacado con una tarjeta honesta de **laboratorio / próximos lanzamientos** (`UpcomingProjectsCard`) que enlace al perfil de GitHub y al formulario de contacto sin fabricar casos ficticios.

## 3. No objetivos (fuera de alcance en Spec 010)

- Casos de estudio ficticios, testimonios inventados o métricas falsas de clientes.
- Llamadas en tiempo real a la API de GitHub (evita límites de rate-limit y dependencia de red en tiempo de carga).
- Favicon SVG y metadatos Open Graph (planificados para `Spec 011`).

## 4. Requisitos funcionales

- **RF-01 (Dominio y validación de proyectos):**
  - Crear `src/domain/projects.ts` con `ProjectCaseStudy`, `ProjectStatus`, `ProjectVisualVariant`, `getProjectStatusLabel`, `validateProjectCatalog` y `assertValidProjectCatalog` (validando URLs opcionales con `isSafeHref`).
- **RF-02 (Catálogo real desacoplado):**
  - Crear `src/data/projects.ts` con el caso técnico real del sitio personal apuntando a `https://github.com/kniball4726`.
- **RF-03 (Composición visual en `#proyectos`):**
  - Crear `ProjectsSection`, `FeaturedProjectCard`, `ProjectSchematic` (diagrama arquitectónico SVG adaptable a modo oscuro/claro) y `UpcomingProjectsCard`.
  - El botón/enlace `"Construyamos algo similar"` navega a `#contacto` y preselecciona la categoría del proyecto en `ProjectInquiryForm`.
  - Los enlaces externos hacia GitHub usan `SafeLink` con `rel="noopener noreferrer"` y `target="_blank"`.
- **RF-04 (Integración en navegación y página):**
  - Añadir `{ id: 'proyectos', href: '#proyectos', label: 'Proyectos' }` en `src/components/layout/navigation.ts` y montar `ProjectsSection` en `HomePage.tsx` entre `ServicesSection` y `ProcessSection`.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.2 AA):** Jerarquía de encabezados coherente (`h2` de sección, `h3` de proyecto/laboratorio), SVG decorativo con `aria-hidden="true"`, enlaces con targets táctiles ≥ 44px y contraste ≥ 4.5:1 en modo oscuro y claro.
- **RNF-02 (Cero dependencias nuevas):** Solo React, TypeScript, CSS Modules y SVG nativo.
- **RNF-03 (Modularidad SRP):** Componentes UI ≤ 150 líneas y pase obligatorio de refactorización modular post-feature.

## 6. Criterios de aceptación

- [x] **CA-01:** `domain/projects.ts` valida el catálogo real, rechaza proyectos incompletos o URLs inseguras (`javascript:`, `data:`) y mapea etiquetas de estado en español.
- [x] **CA-02:** `HomePage` muestra `#proyectos` entre `#servicios` y `#proceso`, y la navegación principal + móvil incluyen el enlace `Proyectos` (`#proyectos`).
- [x] **CA-03:** El caso destacado muestra el esquema SVG, desafío/solución, stack técnico, enlace seguro a `https://github.com/kniball4726` y CTA que preselecciona la categoría en `#contacto`.
- [x] **CA-04:** La tarjeta complementaria comunica honestamente próximos repositorios en camino con enlace a GitHub y `#contacto`.
- [x] **CA-05:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
