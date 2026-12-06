# Spec 016 — URL Pública Absoluta en Metadatos SEO / Open Graph y Enlace Exacto del Repositorio

- **ID:** `016`
- **Tipo:** Aplicación Web (SEO técnico, previsualización social Open Graph y trazabilidad de repositorio)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

El sitio ya está desplegado públicamente en **`https://paginawebpersonal.onrender.com`** y su código vive en **`https://github.com/Kniball4726/paginaWebPersonal`**. Sin embargo:

1. `index.html` aún utiliza rutas relativas (`/og-card.png`) y omite `canonical` y `og:url`, lo que impide que crawlers estrictos como WhatsApp y LinkedIn muestren correctamente la tarjeta social `og-card.png`.
2. El primer caso destacado en `src/data/projects.ts` apunta al perfil general de GitHub en vez del repositorio directo `https://github.com/Kniball4726/paginaWebPersonal`.

## 2. Objetivos

- Configurar `https://paginawebpersonal.onrender.com/` como URL pública canónica en `index.html` (`<link rel="canonical">`, `og:url`) y pasar `og:image` y `twitter:image` a la URL absoluta `https://paginawebpersonal.onrender.com/og-card.png`.
- Actualizar `src/domain/siteMetadata.ts` para incluir `siteUrl`, derivar la URL absoluta de la imagen OG (`resolveOgImageUrl`) y validar `canonical`, `og:url`, `og:image` y `twitter:image` absolutos en `validateHtmlHeadMetadata`.
- Actualizar el `repositoryUrl` de `personal-optical-site` en `src/data/projects.ts` hacia `https://github.com/Kniball4726/paginaWebPersonal`.

## 3. No objetivos (fuera de alcance en Spec 016)

- Configurar dominio personalizado (cuando exista uno propio, bastará reemplazar `siteUrl` y las etiquetas en `index.html`).
- Añadir `liveUrl` redundante en la tarjeta del mismo sitio en el que ya se encuentra el usuario.

## 4. Requisitos funcionales

- **RF-01 (Metadatos absolutos en `index.html`):** Incluir `<link rel="canonical" href="https://paginawebpersonal.onrender.com/" />`, `<meta property="og:url" content="https://paginawebpersonal.onrender.com/" />`, `<meta property="og:image" content="https://paginawebpersonal.onrender.com/og-card.png" />` y `<meta name="twitter:image" content="https://paginawebpersonal.onrender.com/og-card.png" />`.
- **RF-02 (Dominio de metadatos actualizado):** `SITE_METADATA.siteUrl` define `https://paginawebpersonal.onrender.com`, `resolveOgImageUrl(spec)` compone la URL absoluta sin duplicar barras y `validateHtmlHeadMetadata` exige las 4 etiquetas absolutas.
- **RF-03 (Enlace directo al repositorio en `#proyectos`):** `personal-optical-site` en `src/data/projects.ts` apunta a `https://github.com/Kniball4726/paginaWebPersonal`.

## 5. Requisitos no funcionales

- **RNF-01 (Cero dependencias nuevas):** Solo HTML estándar y TypeScript puro.
- **RNF-02 (Modularidad SRP):** Pase obligatorio de refactorización y verificación completa (`typecheck`, `test`, `build`).

## 6. Criterios de aceptación

- [x] **CA-01:** `index.html` incluye `canonical`, `og:url`, `og:image` y `twitter:image` absolutos sobre `https://paginawebpersonal.onrender.com`.
- [x] **CA-02:** `validateHtmlHeadMetadata(indexHtml)` devuelve `{ valid: true }` y rechaza `og:image` relativo o ausencia de `canonical`/`og:url`.
- [x] **CA-03:** El caso destacado `personal-optical-site` enlaza directamente a `https://github.com/Kniball4726/paginaWebPersonal` con `rel="noopener noreferrer"`.
- [x] **CA-04:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
