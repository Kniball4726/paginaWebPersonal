# Plan Técnico 016 — URL Pública Absoluta en Metadatos SEO / Open Graph y Enlace Exacto del Repositorio

Plan de implementación correspondiente a `specs/016/spec.md`, alineado con `docs/constitution.md`.

## 1. Archivos a modificar

```text
index.html                                      # (Actualizado) canonical, og:url y og:image/twitter:image absolutos
src/
├── domain/
│   └── siteMetadata.ts                         # (Actualizado) siteUrl, resolveCanonicalUrl(), resolveOgImageUrl() y validación estricta
└── data/
    └── projects.ts                             # (Actualizado) repositoryUrl exacto de paginaWebPersonal
tests/
├── domain/
│   ├── siteMetadata.test.ts                    # (Actualizado) Verifica URLs absolutas y helpers puros
│   └── projects.test.ts                        # (Actualizado) Verifica URL directa del repo paginaWebPersonal
└── pages/
    └── HomePage.test.tsx                       # (Actualizado) Verifica href exacto del repo paginaWebPersonal
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Estrategia de verificación

- Ejecutar `npm run typecheck`, `npm test` y `npm run build` antes y después del pase obligatorio de refactorización modular.
