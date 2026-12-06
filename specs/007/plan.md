# Plan Técnico 007 — Experiencia Interactiva con Clientes, Asistente de Consulta y Mejoras UX/WCAG 2.2

Plan de implementación correspondiente a `specs/007/spec.md`, alineado con `ux-designer/SKILL.md` y `docs/constitution.md`.

## 1. Arquitectura modular en `src/`

```text
src/
├── domain/
│   ├── inquiryForm.ts                     # (Actualizado) Añade projectStage, timeline, opciones, expectativa viva y formato
│   └── process.ts                         # (Nuevo) Contrato ProcessStep y validación pura de pasos del proceso
├── data/
│   ├── profile.ts                         # (Actualizado) primaryCta.href -> '#contacto', canales opcionales configurables
│   └── process.ts                         # (Nuevo) 3 pasos cronológicos del proceso de trabajo
├── services/
│   └── inquiryDelivery.ts                 # (Nuevo) Envío remoto POST JSON (VITE_INQUIRY_ENDPOINT) con fallback local seguro
├── hooks/
│   ├── useInquiryForm.ts                  # (Actualizado) Soporte onBlur por campo, submitting/deliveryError y delivery remoto
│   └── useActiveSection.ts                # (Nuevo) IntersectionObserver seguro para aria-current="location"
├── components/
│   ├── common/
│   │   ├── OptionChipGroup.tsx            # (Nuevo) Grupo radiogroup accesible con chips táctiles >= 44px
│   │   └── OptionChipGroup.module.css
│   ├── process/
│   │   ├── ProcessSection.tsx             # (Nuevo) Sección #proceso con 3 pasos cronológicos (01–03) y enlace GitHub
│   │   └── ProcessSection.module.css
│   ├── contact/
│   │   ├── FormField.tsx                  # (Actualizado) Marca solo la minoría '(opcional)'
│   │   ├── ProjectFieldsGroup.tsx         # (Actualizado) Usa OptionChipGroup para tipo, etapa y plazo + resumen vivo
│   │   ├── ClientFieldsGroup.tsx          # (Actualizado) Dispara onBlur y aria-required
│   │   ├── ProjectInquiryForm.tsx         # (Actualizado) Resumen de errores, estado enviando y soporte remoto/local
│   │   ├── ProjectInquiryForm.module.css  # (Actualizado) font-size: 1rem (16px) y bordes >= 3:1 WCAG 1.4.11
│   │   └── InquiryConfirmation.tsx        # (Actualizado) Diferencia envío remoto confirmado vs listo para abrir en correo
│   └── layout/
│       ├── navigation.ts                  # (Actualizado) Servicios, Proceso, Contacto, Canales
│       ├── SiteHeader.tsx                 # (Actualizado) aria-current="location" en enlace activo
│       └── MobileNavDrawer.tsx            # (Actualizado) aria-current="location" en móvil
└── styles/
    └── tokens.css                         # (Actualizado) --color-input-border >= 3:1 en dark y light
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Contratos e interfaces

- **`src/domain/inquiryForm.ts`:**
  - `ProjectStage = 'new' | 'existing' | 'team'`
  - `ProjectTimeline = 'urgent' | 'quarter' | 'exploring'`
  - `ProjectInquiryValues` amplía con `projectStage` y `timeline` (con defaults válidos `'new'` y `'quarter'`).
  - `getResponseExpectation(values: ProjectInquiryValues): string` — microcopy vivo que informa qué recibirá el cliente según su selección.
- **`src/services/inquiryDelivery.ts`:**
  - `InquiryDeliveryResult`: `{ status: 'sent_remote' } | { status: 'prepared_local' } | { status: 'error'; message: string }`
  - `deliverProjectInquiry(values: ProjectInquiryValues, options?: { endpoint?: string; fetchFn?: typeof fetch }): Promise<InquiryDeliveryResult>`

## 3. Estrategia de verificación

- `tests/domain/inquiryForm.test.ts`: pruebas de nuevos campos (`projectStage`, `timeline`), expectativa viva y resumen completo.
- `tests/services/inquiryDelivery.test.ts`: pruebas de envío `POST` remoto exitoso, error HTTP/red y modo local sin endpoint.
- `tests/components/ProjectInquiryForm.test.tsx`: selección por chips (`role="radio"`), validación `onBlur`, resumen de errores, envío remoto exitoso y fallback ante fallo remoto.
- `tests/pages/HomePage.test.tsx`: verificación de `#proceso`, CTA primario apuntando a `#contacto`, preselección de chip desde `#servicios` y regresión completa de `Spec 001`–`006`.
