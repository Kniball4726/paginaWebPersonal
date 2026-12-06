# Plan Técnico 014 — Incorporación de `StockAgent` (Escritorio + Software a Medida) y Grilla de 3 Pilares en `#proyectos`

Plan de implementación correspondiente a `specs/014/spec.md`, alineado con `docs/constitution.md`.

## 1. Archivos a modificar

```text
src/
├── data/
│   └── projects.ts                                 # (Actualizado) Añade StockAgent (category: 'desktop', visualVariant: 'desktop-tool', sin marcas de terceros)
└── components/projects/
    ├── ProjectsSection.tsx                         # (Actualizado) Selecciona layout de grilla para 1 / 2 / 3+ proyectos
    ├── ProjectsSection.module.css                  # (Actualizado) Añade .threeColumnGrid (>= 1040px) y .twoColumnGrid (>= 960px)
    └── FeaturedProjectCard.module.css              # (Actualizado) Padding y densidad afinada para 3 columnas en escritorio
tests/
├── domain/projects.test.ts                         # (Actualizado) Verifica los 3 pilares reales y guarda contra nombres comerciales de terceros
└── pages/HomePage.test.tsx                         # (Actualizado) Verifica StockAgent, desktop-tool, enlace GitHub y preselección 'desktop'
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Estrategia de verificación

- `tests/domain/projects.test.ts`: validar 3 proyectos reales (`web`, `custom`, `desktop`), URL `https://github.com/Kniball4726/Agentes` y ausencia de marcas comerciales de terceros (`web supplements`, `ultratech`).
- `tests/pages/HomePage.test.tsx`: verificar renderizado de `StockAgent`, esquema `desktop-tool`, enlace seguro a `Agentes` y preselección de `Aplicaciones de escritorio` en `#contacto`.
- Verificación completa: `npm run typecheck`, `npm test` y `npm run build` antes y después del pase obligatorio de refactorización modular.
