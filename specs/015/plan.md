# Plan Técnico 015 — Divulgación Progresiva en `#proyectos` y Pulido UX/UI Final

Plan de implementación correspondiente a `specs/015/spec.md`, derivado de la evaluación `/ux-designer`.

## 1. Archivos a modificar

```text
src/
├── styles/
│   └── tokens.css                                # (Actualizado) Token --gradient-reading-scrim radial suave para modo oscuro y claro
└── components/
    ├── projects/
    │   ├── FeaturedProjectCard.tsx               # (Actualizado) <details>/<summary> nativo para Desafío, Solución e Hitos técnicos
    │   ├── FeaturedProjectCard.module.css        # (Actualizado) Estilos del acordeón nativo (>= 44px) y proporción compacta
    │   ├── ProjectSchematic.module.css           # (Actualizado) max-height compacto (9.25rem) para proporción equilibrada en 3 columnas
    │   └── ProjectsSection.module.css            # (Actualizado) .threeColumnGrid align-items: start + respaldo radial suave en .header
    ├── process/
    │   └── ProcessSection.module.css             # (Actualizado) Reemplaza rectángulo sólido en .stepBody/.header por --gradient-reading-scrim
    └── contact/
        ├── ProjectInquiryForm.tsx                # (Actualizado) Pasa errorSummary como slot a ProjectFieldsGroup
        ├── ProjectFieldsGroup.tsx                # (Actualizado) Renderiza errorSummary sobre campos de texto + placeholder compacto en stack
        └── ClientFieldsGroup.tsx                 # (Actualizado) Placeholder conciso "Ej. Estudio Norte"
tests/
└── pages/HomePage.test.tsx                       # (Actualizado) Verifica <details>/<summary> expandible en proyectos
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Estrategia de verificación

- `tests/pages/HomePage.test.tsx`: verificar presencia de controles `"Ver arquitectura y detalles técnicos"` en `#proyectos` y apertura accesible del `<details>` mostrando `Desafío` y `Solución`.
- `tests/components/ProjectInquiryForm.test.tsx`: verificar que el resumen de errores y el foco en `#inquiry-project-details` siguen operando al 100%.
- Verificación completa: `npm run typecheck`, `npm test` y `npm run build` antes y después del pase obligatorio de refactorización modular.
