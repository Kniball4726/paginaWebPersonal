# Spec 014 — Incorporación de `StockAgent` (Escritorio + Software a Medida) y Grilla de 3 Pilares en `#proyectos`

- **ID:** `014`
- **Tipo:** Aplicación Web (Expansión del portafolio a los 3 pilares reales y balance visual de 3 columnas)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Con la incorporación del repositorio **`Agentes` (`StockAgent`)** (`https://github.com/Kniball4726/Agentes`), el portafolio completa los **3 pilares reales** de la propuesta de valor (**Web**, **Software a medida / API** y **Aplicaciones de escritorio**). Mantener una grilla de 2 columnas con 3 proyectos generaría una tarjeta huérfana en la segunda fila; además la redacción debe permanecer 100% libre de nombres comerciales de terceros por derechos de autor.

## 2. Objetivos

- Agregar `StockAgent` (`id: 'stock-agent'`) en `src/data/projects.ts` con categoría `'desktop'`, esquema técnico `'desktop-tool'`, stack real (`Python`, `Flet`, `FastAPI`, `SQLite`, `Flutter`, `Pytest`), enlace seguro a `https://github.com/Kniball4726/Agentes` y cero nombres comerciales de terceros.
- Adaptar `ProjectsSection` para renderizar los 3 proyectos destacados en una **grilla equilibrada de 3 columnas** en escritorio (`>= 1040px`) —espejando exactamente los 3 pilares de `#servicios`— con `UpcomingProjectsCard` como banda horizontal inferior (`grid-column: 1 / -1`), apilando a 1 columna limpia por debajo de `1040px`.
- Ajustar la densidad interior de `FeaturedProjectCard` para lectura cómoda en 3 columnas y verificar con pruebas unitarias e integración (incluyendo guarda explícita contra nombres comerciales de clientes).

## 3. No objetivos (fuera de alcance en Spec 014)

- Mencionar nombres comerciales de clientes o empresas en las tarjetas de proyecto.
- Introducir dependencias externas o capturas pesadas.

## 4. Requisitos funcionales

- **RF-01 (Caso técnico `StockAgent` en `src/data/projects.ts`):** Agregar el caso real apuntando a `https://github.com/Kniball4726/Agentes`, categoría `'desktop'` y `visualVariant: 'desktop-tool'`, redactado sin marcas de terceros.
- **RF-02 (Grilla adaptable de 1 / 2 / 3+ proyectos en `ProjectsSection`):**
  - `1` proyecto → `.asymmetricGrid` (`1.55fr / 0.85fr`) + `UpcomingProjectsCard` en `sidebar`.
  - `2` proyectos → `.twoColumnGrid` (`repeat(2, 1fr)`) + `UpcomingProjectsCard` en `banner`.
  - `3+` proyectos → `.threeColumnGrid` (`repeat(3, 1fr)` en `>= 1040px`) + `UpcomingProjectsCard` en `banner`.
- **RF-03 (Preselección y accesibilidad WCAG 2.4.4):** Hacer clic en `"Quiero algo similar"` de `StockAgent` lleva a `#contacto` y preselecciona *"Aplicaciones de escritorio"* (`desktop`); los enlaces mantienen `aria-label` específicos por proyecto y `rel="noopener noreferrer"`.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.2 AA):** Contraste ≥ 4.5:1, targets táctiles ≥ 44px, esquemas SVG con `aria-hidden="true"` y cero desbordamiento horizontal en `320px` y `1440px`.
- **RNF-02 (Cero dependencias nuevas):** Solo React, TypeScript y CSS Modules.
- **RNF-03 (Modularidad SRP):** Componentes ≤ 150 líneas y pase obligatorio de refactorización modular.

## 6. Criterios de aceptación

- [x] **CA-01:** `featuredProjects` contiene los 3 casos reales (`web`, `custom`, `desktop`) validados sin nombres comerciales de terceros.
- [x] **CA-02:** `ProjectsSection` renderiza los 3 proyectos en grilla de 3 columnas en escritorio junto a los esquemas `optical-web`, `system-architecture` y `desktop-tool`, más `UpcomingProjectsCard` en banda horizontal inferior.
- [x] **CA-03:** El enlace de `StockAgent` apunta a `https://github.com/Kniball4726/Agentes` con `rel="noopener noreferrer"` y su CTA preselecciona `Aplicaciones de escritorio` en `#contacto`.
- [x] **CA-04:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
