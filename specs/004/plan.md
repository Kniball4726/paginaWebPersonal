# Plan Técnico 004 — Servicios de Desarrollo (Web, Escritorio, Software a Medida y Stack Adaptable)

Plan de implementación correspondiente a `specs/004/spec.md` y alineado con `docs/constitution.md`.

## 1. Enfoque de arquitectura

Se amplía la arquitectura por capas manteniendo flujo unidireccional (`pages -> components -> data -> domain`):

```text
src/
├── domain/
│   └── services.ts                    # (Nuevo) Tipos ServiceOffering, validación de catálogo y helper mailto por servicio
├── data/
│   ├── profile.ts                     # (Actualizado) Propuesta de valor ampliada a web, escritorio, software a medida y stack adaptable
│   └── services.ts                    # (Nuevo) Catálogo editable con las 4 líneas de desarrollo
├── components/
│   ├── layout/
│   │   └── SiteHeader.tsx             # (Actualizado) Enlace de navegación a #servicios
│   └── services/
│       ├── ServiceCard.tsx            # (Nuevo) Tarjeta semántica <article> con entregables y enlace de consulta directa
│       ├── ServiceCard.module.css
│       ├── ServicesSection.tsx        # (Nuevo) Sección #servicios con grilla arquitectónica 2x2 y nota de adaptabilidad
│       └── ServicesSection.module.css
└── pages/
    └── HomePage.tsx                   # (Actualizado) Inyecta y compone ServicesSection debajo del Hero
```

### Dependencias externas
Ninguna dependencia nueva.

## 2. Contratos e interfaces

- **`src/domain/services.ts`:**
  - `ServiceCategory = 'web' | 'desktop' | 'custom' | 'stack'`
  - `ServiceOffering`: `{ id, category, title, summary, deliverables, inquirySubject }`
  - `validateServiceCatalog(offerings: readonly ServiceOffering[]): ServiceCatalogValidationResult`
  - `assertValidServiceCatalog(offerings: readonly ServiceOffering[]): readonly ServiceOffering[]`
  - `buildServiceInquiryHref(email: string, offering: ServiceOffering): string` (delegando en `buildMailtoHref` de `src/domain/links.ts`).
- **`HomePage`:** acepta `services?: readonly ServiceOffering[]` (por defecto `serviceOfferings`) para pruebas aisladas.

## 3. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Saturación visual sobre el fondo 3D al sumar una segunda sección | Medio | Usar las mismas superficies translúcidas calibradas (`--color-surface-glass`, `backdrop-filter: blur(14px)`), bordes sutiles y redacción concisa en formato oración sin decoraciones innecesarias. |
| Enlaces de consulta repetidos con el mismo texto accesible ("Consultar") | Bajo | Incluir `aria-label` descriptivo por servicio (p. ej. `"Consultar sobre Aplicaciones de escritorio"`) para lectores de pantalla. |

## 4. Estrategia de verificación

- `tests/domain/services.test.ts`: validación del catálogo real, rechazo de duplicados/campos vacíos y generación de `buildServiceInquiryHref`.
- `tests/pages/HomePage.test.tsx`: verificación del enlace `Servicios` en el encabezado, renderizado de las 4 líneas de servicio (web, escritorio, software a medida, stack a elección), atributos `mailto:` y compatibilidad total con `Spec 001`–`003`.
- Verificación completa antes y después del pase de refactorización: `npm run typecheck`, `npm test`, `npm run build`.
