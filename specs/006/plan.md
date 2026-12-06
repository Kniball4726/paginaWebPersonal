# Plan Técnico 006 — Formulario Futurista Transparente de Solicitud de Proyecto

Plan de implementación correspondiente a `specs/006/spec.md`, aplicando principios de `generate-frontend-forms` (validación por esquema, ciclo `onDynamic`, campos agrupados y condicionales) y `docs/constitution.md`.

## 1. Arquitectura modular en `src/`

```text
src/
├── domain/
│   └── inquiryForm.ts                     # (Nuevo) Esquema, tipos, opciones, validación condicional y formato mailto/resumen
├── hooks/
│   └── useInquiryForm.ts                  # (Nuevo) Estado del formulario, ciclo onDynamic, preselección y reset
├── components/
│   ├── contact/
│   │   ├── FormField.tsx                  # (Nuevo) Layout accesible apilado (label, hint, error aria-describedby)
│   │   ├── FormField.module.css
│   │   ├── InquiryConfirmation.tsx        # (Nuevo) Vista post-envío transparente con resumen, mailto y copiar
│   │   ├── InquiryConfirmation.module.css
│   │   ├── ProjectInquiryForm.tsx         # (Nuevo) Formulario transparente con FieldGroups y campo condicional de stack
│   │   ├── ProjectInquiryForm.module.css
│   │   ├── ContactSection.tsx             # (Nuevo) Sección #contacto con introducción y formulario
│   │   └── ContactSection.module.css
│   ├── layout/
│   │   └── navigation.ts                  # (Actualizado) Añade enlace 'Contacto' -> '#contacto'
│   └── services/
│       ├── ServiceCard.tsx                # (Actualizado) Permite preseleccionar el tipo de desarrollo en #contacto
│       └── ServicesSection.tsx            # (Actualizado) Pasa callback onSelectService
├── pages/
│   └── HomePage.tsx                       # (Actualizado) Conecta preselección Servicios -> Contacto y renderiza ContactSection
└── styles/
    └── tokens.css                         # (Actualizado) Tokens de superficie transparente e inputs glassmorphic duales
```

### Dependencias externas
Ninguna dependencia nueva; se mantiene el bundle ligero respetando `docs/constitution.md`.

## 2. Contratos e interfaces

- **`src/domain/inquiryForm.ts`:**
  - `DevelopmentType = ServiceCategory` (`'web' | 'desktop' | 'custom' | 'stack'`)
  - `ProjectInquiryValues`: `{ clientName, clientEmail, company, developmentType, preferredStack, projectDetails }`
  - `InquiryFieldName = keyof ProjectInquiryValues`
  - `InquiryFieldErrors = Partial<Record<InquiryFieldName, string>>`
  - `validateInquiryForm(values: ProjectInquiryValues): { valid: true; data: ProjectInquiryValues } | { valid: false; errors: InquiryFieldErrors }`
  - `formatInquirySummary(values: ProjectInquiryValues): string`
  - `buildInquiryMailtoHref(recipientEmail: string, values: ProjectInquiryValues): string`

## 3. Estrategia de verificación

- `tests/domain/inquiryForm.test.ts`: pruebas de validación obligatoria, correo inválido, validación condicional de `preferredStack` cuando `developmentType === 'stack'`, resumen y `mailto:`.
- `tests/components/ProjectInquiryForm.test.tsx`: ciclo `onDynamic` (validación al enviar y limpieza dinámica al corregir), campo condicional de stack, envío exitoso, copia de resumen y reinicio.
- `tests/pages/HomePage.test.tsx`: verificación de `#contacto`, enlace `Contacto` en navegación y preselección al pulsar una tarjeta en `#servicios`.
- Comandos finales antes y después de refactorizar: `npm run typecheck`, `npm test`, `npm run build`.
