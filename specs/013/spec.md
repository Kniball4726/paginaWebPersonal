# Spec 013 — Incorporación de `DepoPasteurAPI` en `#proyectos` y Banda Horizontal de Próximos Repositorios

- **ID:** `013`
- **Tipo:** Aplicación Web (Expansión del catálogo real de proyectos, equilibrio de grilla y WCAG 2.4.4)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Con la finalización de **`DepoPasteurAPI`** (`https://github.com/Kniball4726/DepoPasteurAPI`), el portafolio ya cuenta con dos casos técnicos reales y complementarios (Frontend/Sistema Óptico Web + Backend REST SDD en producción). Incorporarlo requiere:

1. Redactar la ficha técnica basándose estrictamente en la arquitectura real del repositorio **sin exponer el nombre comercial del cliente** por derechos de autor.
2. Adaptar el layout de `#proyectos` para 2 proyectos destacados en paralelo y convertir `UpcomingProjectsCard` en una **banda horizontal de ancho completo** debajo de la grilla (evitando un hueco vacío en la segunda fila).
3. Diferenciar los nombres accesibles (`aria-label`) de los enlaces repetidos `"Ver código en GitHub"` y `"Quiero algo similar"` por proyecto para cumplir **WCAG 2.4.4 (Link Purpose)**.

## 2. Objetivos

- Agregar `DepoPasteurAPI` en `src/data/projects.ts` con categoría `custom`, esquema técnico `system-architecture`, stack real (`Node.js`, `TypeScript`, `Express 5`, `MongoDB`, `OpenAPI`, `Docker`) y enlace seguro a `https://github.com/Kniball4726/DepoPasteurAPI`, manteniendo la redacción neutral (*depósito comercial*) sin nombres comerciales de terceros.
- Actualizar `ProjectsSection` y `UpcomingProjectsCard` para soportar el modo `banner` horizontal (`grid-column: 1 / -1`) cuando existan 2 o más proyectos destacados.
- Incorporar `aria-label` contextual en los enlaces de acción de `FeaturedProjectCard` (WCAG 2.4.4).

## 3. No objetivos (fuera de alcance en Spec 013)

- Mencionar nombres comerciales de clientes o información confidencial.
- Filtros de categoría (con 2 proyectos escaneables simultáneamente añadir filtros genera fricción innecesaria).

## 4. Requisitos funcionales

- **RF-01 (Caso técnico `DepoPasteurAPI` en `src/data/projects.ts`):** Incluir la ficha validada mediante `assertValidProjectCatalog` apuntando a `https://github.com/Kniball4726/DepoPasteurAPI`, categoría `'custom'` y `visualVariant: 'system-architecture'`, sin nombres comerciales de clientes.
- **RF-02 (Banda horizontal de próximos repositorios):** Cuando `projects.length >= 2`, `UpcomingProjectsCard` se renderiza con variante horizontal `banner` ocupando todo el ancho inferior de `.catalogGrid` (sin `position: sticky` vertical).
- **RF-03 (Propósito de enlaces distinguible — WCAG 2.4.4):** `FeaturedProjectCard` asigna `aria-label` específicos por título de proyecto a los enlaces de repositorio, demo y `"Quiero algo similar"`.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.2 AA):** Enlaces distinguibles por lector de pantalla (2.4.4), contraste ≥ 4.5:1, targets táctiles ≥ 44px.
- **RNF-02 (Cero dependencias nuevas y retrocompatibilidad):** Sin cambios disruptivos en `ProjectCaseStudy` ni `HomePageProps`.
- **RNF-03 (Modularidad SRP):** Componentes ≤ 150 líneas y pase obligatorio de refactorización modular.

## 6. Criterios de aceptación

- [x] **CA-01:** `featuredProjects` contiene 2 casos válidos (`personal-optical-site` y `depo-pasteur-api`), con enlace seguro a `https://github.com/Kniball4726/DepoPasteurAPI` y sin nombres comerciales de clientes.
- [x] **CA-02:** `ProjectsSection` muestra ambos proyectos en paralelo en escritorio (con esquemas `optical-web` y `system-architecture`) y `UpcomingProjectsCard` en formato banda horizontal de ancho completo debajo.
- [x] **CA-03:** Hacer clic en `"Quiero algo similar"` de `DepoPasteurAPI` preselecciona `Software a medida` (`custom`) en `#contacto`, y cada enlace de proyecto posee `aria-label` inequívoco.
- [x] **CA-04:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
