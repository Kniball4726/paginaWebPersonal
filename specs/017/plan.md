# Plan Técnico 017 — Formulario Presencial de Levantamiento de Requerimientos y Aceptación Inicial de Prototipo

Plan de implementación correspondiente a `specs/017/spec.md`, alineado con `docs/constitution.md`.

## 1. Arquitectura modular en `src/`

```text
src/
├── domain/
│   ├── viewRoute.ts                                # (Nuevo) AppView ('home' | 'discovery'), resolveAppView() y constantes de ruta
│   ├── discoveryOptions.ts                         # (Nuevo) Catálogos de tipos de solución, modalidades, prioridades y checklists RNF
│   └── discoveryBrief.ts                           # (Nuevo) Modelo DiscoveryBrief, fábrica inicial, numeración RF y exportador Markdown
├── hooks/
│   ├── useAppView.ts                               # (Nuevo) Sincroniza vista activa con query/hash e historial del navegador
│   └── useDiscoveryBrief.ts                        # (Nuevo) Estado y acciones del acta presencial (RF dinámicos, RNF, firmas, reset)
├── components/
│   ├── layout/
│   │   └── SiteFooter.tsx                          # (Actualizado) Enlace discreto "Acta presencial" (?vista=levantamiento)
│   └── discovery/
│       ├── DiscoverySheet.module.css               # (Nuevo) Layout editorial, controles 16px y hoja @media print A4 profesional
│       ├── DiscoveryToolbar.tsx                    # (Nuevo) Barra de acciones (Volver, Tema, Imprimir/PDF, Copiar MD, Limpiar)
│       ├── DiscoveryToolbar.module.css             # (Nuevo) Estilos de barra ocultable en impresión
│       ├── ClientMeetingSection.tsx                # (Nuevo) Bloques 1 y 2: Acta/reunión y datos del cliente
│       ├── ScopeVisionSection.tsx                  # (Nuevo) Bloque 3: Tipos de solución, problema, objetivo, usuarios y fuera de alcance
│       ├── RequirementsSection.tsx                 # (Nuevo) Bloques 4 y 5: Lista dinámica RF + checklist y notas RNF
│       ├── PrototypeSignoffSection.tsx             # (Nuevo) Bloques 6 y 7: Prototipo inicial, plazos, cláusula y doble firma
│       ├── SignaturePad.tsx                        # (Nuevo) Canvas de firma táctil/mouse con aclaración, DNI/cargo y fecha
│       └── SignaturePad.module.css                 # (Nuevo) Estilos ópticos + líneas limpias para firma en papel
├── pages/
│   └── DiscoverySheetPage.tsx                      # (Nuevo) Composición de página presencial (cargada con React.lazy)
└── App.tsx                                         # (Actualizado) Enrutamiento ligero HomePage vs lazy(DiscoverySheetPage)
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Estrategia de verificación

- `tests/domain/discoveryBrief.test.ts`: pruebas puras para `resolveAppView`, fábrica inicial de acta, formato `RF-01`, exportación Markdown completa (incluyendo RF, RNF, prototipo y estado de firmas).
- `tests/pages/DiscoverySheetPage.test.tsx`: pruebas de interacción (completar cliente, agregar/eliminar `RF`, marcar `RNF`, copiar acta en Markdown con feedback `aria-live`, reiniciar acta e invocar `window.print()`).
- `tests/pages/HomePage.test.tsx`: verificar que el footer mantiene el enlace `"Acta presencial"` (`?vista=levantamiento`) sin regresiones.
- Verificación completa: `npm run typecheck`, `npm test` y `npm run build` (confirmando chunk separado para `DiscoverySheetPage`) antes y después del pase obligatorio de refactorización modular.
