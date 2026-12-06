# Plan Técnico 008 — Jerarquía y Ritmo Visual (Hero, Servicios, Proceso y Tipografía Técnica)

Plan de implementación correspondiente a `specs/008/spec.md`, alineado con `docs/constitution.md` y `.agents/skills/frontend-design/SKILL.md`.

## 1. Arquitectura modular en `src/`

```text
index.html                                      # (Actualizado) Añade IBM Plex Mono (400;500)
src/
├── styles/
│   └── tokens.css                              # (Actualizado) Añade token --font-mono
├── domain/
│   └── services.ts                             # (Actualizado) StackGroup, validación opcional y partitionServiceOfferings()
├── data/
│   ├── profile.ts                              # (Actualizado) Facts no redundantes (Ubicación, Modalidad, Respuesta)
│   └── services.ts                             # (Actualizado) stackGroups estructurados en 'flexible-stack'
└── components/
    ├── hero/
    │   ├── HeroSection.tsx                     # (Actualizado) Elimina bloque redundante "Cómo trabajo"
    │   ├── HeroSection.module.css              # (Actualizado) Ajusta espaciado above the fold y limpia reglas sin uso
    │   ├── OrbitalTelemetryCard.tsx            # (Actualizado) Correo directo como SafeLink mailto:
    │   └── OrbitalTelemetryCard.module.css     # (Actualizado) --font-mono en reloj/GMT-3 y estilos interactivos del enlace
    ├── services/
    │   ├── ServicesSection.tsx                 # (Actualizado) Separa pilares (3 cols) y StackBand horizontal
    │   ├── ServicesSection.module.css          # (Actualizado) Grilla de 3 columnas + ritmo hacia StackBand
    │   ├── StackBand.tsx                       # (Nuevo) Banda horizontal destacada con matriz de stack y CTA a #contacto
    │   └── StackBand.module.css                # (Nuevo) Layout asimétrico + etiquetas técnicas en --font-mono
    └── process/
        ├── ProcessSection.tsx                  # (Actualizado) Estructura de línea de tiempo abierta (<ol> con nodos 01–03)
        └── ProcessSection.module.css           # (Actualizado) Riel horizontal conectado (desktop) / vertical (móvil) sin glass cards
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Contratos e interfaces

- **`src/domain/services.ts`:**
  ```ts
  export interface StackGroup {
    readonly label: string;
    readonly items: readonly string[];
  }

  export interface ServiceOffering {
    readonly id: string;
    readonly category: ServiceCategory;
    readonly title: string;
    readonly summary: string;
    readonly deliverables: readonly string[];
    readonly inquirySubject: string;
    readonly stackGroups?: readonly StackGroup[];
  }

  export interface PartitionedServices {
    readonly coreOfferings: readonly ServiceOffering[];
    readonly stackOffering?: ServiceOffering;
  }

  export function partitionServiceOfferings(
    offerings: readonly ServiceOffering[],
  ): PartitionedServices;
  ```
- **Retrocompatibilidad:** `FreelancerProfile.specialties` se conserva en `src/domain/profile.ts` y `src/data/profile.ts` sin romper contratos ni pruebas de dominio.

## 3. Estrategia de verificación

- `tests/domain/services.test.ts`: validar `stackGroups` válidos e inválidos, y probar `partitionServiceOfferings` (3 pilares + 1 banda stack).
- `tests/domain/profile.test.ts`: verificar vigencia del perfil actualizado.
- `tests/pages/HomePage.test.tsx`:
  - Verificar que el Hero ya no duplica `"Cómo trabajo"` y que el correo en `OrbitalTelemetryCard` es un enlace `mailto:` real.
  - Verificar renderizado de los 3 pilares, de `StackBand` con los grupos tecnológicos y que al hacer clic en su CTA se preselecciona `En el stack que prefieras` en `#contacto`.
  - Verificar que `#proceso` mantiene sus 3 pasos numerados (`01`, `02`, `03`) y el enlace a GitHub.
- Verificación completa: `npm run typecheck`, `npm test` y `npm run build` antes y después de la refactorización modular.
