# Plan Técnico 011 — Identidad Externa (Favicon SVG, `theme-color` y Metadatos Open Graph / Twitter Card)

Plan de implementación correspondiente a `specs/011/spec.md`, alineado con `docs/constitution.md`.

## 1. Arquitectura modular

```text
public/
├── favicon.svg                         # (Nuevo) Favicon SVG óptico (rombo + órbita en #090d14 / #38bdf8)
└── og-card.png                         # (Nuevo) Tarjeta social PNG 1200x630 (Obsidiana Óptica)
index.html                              # (Actualizado) Favicon, theme-color dual, Open Graph y Twitter Card
src/domain/
└── siteMetadata.ts                     # (Nuevo) Contratos y validación pura de metadatos HTML + dimensiones PNG
tests/domain/
└── siteMetadata.test.ts                # (Nuevo) Verifica index.html, public/favicon.svg y cabecera/dimensiones de public/og-card.png
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Contratos e interfaces

- **`src/domain/siteMetadata.ts`:**
  - `SITE_METADATA`: constantes canónicas (`title`, `description`, `locale`, `faviconPath`, `ogImagePath`, `ogImageWidth: 1200`, `ogImageHeight: 630`, `themeColorDark: '#090d14'`, `themeColorLight: '#f3f6fa'`).
  - `parsePngDimensions(bytes: Uint8Array): { width: number; height: number } | null`: lector puro del header PNG (`IHDR`) sin dependencias externas.
  - `validateHtmlHeadMetadata(html: string): { valid: true } | { valid: false; errors: readonly string[] }`: valida presencia de favicon, `theme-color` dual, Open Graph y Twitter Card.

## 3. Estrategia de verificación

- `tests/domain/siteMetadata.test.ts`:
  - Verifica que `validateHtmlHeadMetadata` aprueba `index.html` real y rechaza HTML incompleto.
  - Verifica que `public/favicon.svg` contiene `<svg` válido con `viewBox`.
  - Verifica que `public/og-card.png` tiene firma PNG válida y dimensiones exactas `1200×630` usando `parsePngDimensions`.
- Compilación: comprobar que `npm run build` copia `favicon.svg` y `og-card.png` dentro de `dist/`.
