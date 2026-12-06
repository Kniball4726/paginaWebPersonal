# Plan Técnico 012 — Remediación de Auditoría UX/UI y Cumplimiento WCAG 2.2 AA

Plan de implementación correspondiente a `specs/012/spec.md`, derivado directamente de la auditoría `/ux-designer`.

## 1. Archivos a modificar

```text
src/
├── domain/
│   └── sceneChoreography.ts                      # (Actualizado) Mayor profundidad (cameraOffsetZ) y encuadre lateral más calmo en secciones de lectura
├── hooks/
│   └── useInquiryForm.ts                         # (Actualizado) FIELD_ORDER alineado al orden visual real del DOM
├── styles/
│   └── global.css                                # (Actualizado) scroll-padding-top: 5.5rem en html (WCAG 2.4.11)
└── components/
    ├── layout/
    │   ├── SiteHeader.tsx                        # (Actualizado) Prop role opcional; retira subtítulo truncado del header sticky
    │   ├── SiteHeader.module.css                 # (Actualizado) .skipLink fixed + limpieza de reglas .role sin uso
    │   └── SiteFooter.module.css                 # (Actualizado) .link min-height: 2.75rem (44px)
    ├── projects/
    │   ├── ProjectsSection.module.css            # (Actualizado) .asymmetricGrid align-items: start
    │   └── UpcomingProjectsCard.module.css       # (Actualizado) position: sticky; top: 5.5rem en escritorio (> 960px)
    ├── process/
    │   └── ProcessSection.module.css             # (Actualizado) .githubLink min-height: 2.75rem + velo sutil sin bordes en .stepBody
    └── contact/
        ├── ContactSection.module.css             # (Actualizado) .introColumn sticky en escritorio + velo sutil protector de contraste
        ├── ProjectInquiryForm.tsx                # (Actualizado) Ubica .errorSummary junto a .submitRow y enfoca primer campo inválido en orden visual
        ├── ProjectInquiryForm.module.css         # (Actualizado) .twoColumns align-items: start
        ├── ClientFieldsGroup.tsx                 # (Actualizado) Placeholder conciso apto para 320px
        └── FormField.module.css                  # (Actualizado) Elimina regla muerta .required
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Estrategia de verificación

- Actualizar `tests/components/ProjectInquiryForm.test.tsx` para verificar que al enviar el formulario vacío el foco recae sobre el primer campo inválido en orden visual (`Cuéntame sobre el proyecto`) y se muestra el resumen de errores.
- Ejecutar `tests/domain/sceneTheme.test.ts` y toda la suite (`npm test`), `npm run typecheck` y `npm run build` antes y después del pase obligatorio de refactorización modular.
