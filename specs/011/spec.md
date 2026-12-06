# Spec 011 — Identidad Externa (Favicon SVG, `theme-color` y Metadatos Open Graph / Twitter Card)

- **ID:** `011`
- **Tipo:** Aplicación Web (Identidad de marca en navegador y previsualización en redes sociales)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

El archivo `index.html` define título y `meta description`, pero todavía carece de:
- Un **favicon SVG** propio alineado con la estética de precisión óptica (actualmente el navegador muestra un ícono genérico).
- Meta etiquetas **`theme-color`** adaptables a modo oscuro (`#090d14`) y modo claro (`#f3f6fa`).
- Metadatos **Open Graph** y **Twitter Card** junto a una imagen social **PNG (`1200×630`)** compatible con WhatsApp, LinkedIn, X/Twitter y Discord al compartir el enlace.

## 2. Objetivos

- Crear `public/favicon.svg` minimalista inspirado en el rombo `brandMark` y el sistema orbital óptico (`#090d14` + `#38bdf8`).
- Incorporar `public/og-card.png` (`1200×630` PNG) coherente con la paleta **Obsidiana Óptica** y la propuesta de valor real de Gregory Rodriguez.
- Actualizar `index.html` con `link rel="icon"`, `meta name="theme-color"` dual (`dark`/`light`), Open Graph (`og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`) y Twitter Card (`summary_large_image`), usando rutas relativas limpias hasta contar con dominio definitivo.
- Crear un módulo puro de validación/constantes en `src/domain/siteMetadata.ts` y pruebas automatizadas en `tests/domain/siteMetadata.test.ts` que verifiquen `index.html`, `public/favicon.svg` y la firma/dimensiones de `public/og-card.png`.

## 3. No objetivos (fuera de alcance en Spec 011)

- Dominio definitivo en `og:url` o `<link rel="canonical">` (el usuario aún no tiene dominio configurado; quedará documentado en `MEMORY.md` para agregarlo al desplegar).
- Generación dinámica de imágenes OG en servidor.

## 4. Requisitos funcionales

- **RF-01 (Favicon SVG propio):** `public/favicon.svg` válido, ligero y legible a `16×16` y `32×32`, referenciado desde `index.html`.
- **RF-02 (Imagen Open Graph PNG `1200×630`):** `public/og-card.png` en formato PNG real con dimensiones exactas `1200×630`, diseño de precisión óptica y texto legible en español sin erratas.
- **RF-03 (Metadatos completos en `index.html`):** Incluir `theme-color` para ambos esquemas, Open Graph completo y Twitter Card `summary_large_image` apuntando a `/og-card.png`.
- **RF-04 (Validación de metadatos y assets):** `src/domain/siteMetadata.ts` centraliza las constantes de metadatos y provee validación pura (`validateSiteHeadMetadata`) testeada contra el `index.html` real y los archivos de `public/`.

## 5. Requisitos no funcionales

- **RNF-01 (Cero dependencias nuevas):** Solo activos estáticos en `public/`, HTML estándar y TypeScript puro.
- **RNF-02 (Compatibilidad de despliegue Vite):** Los archivos de `public/` deben copiarse automáticamente a `dist/favicon.svg` y `dist/og-card.png` en `npm run build`.
- **RNF-03 (Modularidad SRP):** Pase obligatorio de refactorización modular y verificación completa (`typecheck`, `test`, `build`).

## 6. Criterios de aceptación

- [x] **CA-01:** `public/favicon.svg` existe, es un SVG válido y está enlazado en `index.html`.
- [x] **CA-02:** `public/og-card.png` existe, es un PNG válido de `1200×630` píxeles y está referenciado en `og:image` y `twitter:image`.
- [x] **CA-03:** `index.html` contiene `theme-color` dual (`#090d14` / `#f3f6fa`), etiquetas Open Graph y Twitter Card completas en español.
- [x] **CA-04:** `tests/domain/siteMetadata.test.ts` valida el HTML y los activos de `public/`, y `npm run build` produce `dist/favicon.svg` y `dist/og-card.png`.
- [x] **CA-05:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
