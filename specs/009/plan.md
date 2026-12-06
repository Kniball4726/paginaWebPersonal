# Plan Técnico 009 — Iconografía Técnica CAD en Servicios y Coreografía 3D Reactiva al Scroll

Plan de implementación correspondiente a `specs/009/spec.md`, alineado con `docs/constitution.md` y `.agents/skills/threejs-animation/SKILL.md`.

## 1. Arquitectura modular en `src/`

```text
src/
├── domain/
│   ├── sceneChoreography.ts                  # (Nuevo) Poses 3D por sección, normalizeScrollProgress y resolveChoreographyTarget
│   └── sceneTheme.ts                         # (Actualizado) Re-exporta contratos de sceneChoreography
├── services/three/
│   ├── sceneAnimation.ts                     # (Actualizado) Amortiguación (MathUtils.damp) de pose coreográfica tras mixer.update
│   └── futuristicScene.ts                    # (Actualizado) setActiveSection + listener pasivo scroll + limpieza en dispose
├── components/
│   ├── background/
│   │   └── FuturisticBackdrop.tsx            # (Actualizado) Prop activeSection sincronizada con el controlador 3D
│   └── services/
│       ├── ServiceIcon.tsx                   # (Nuevo) Micro-esquemas SVG CAD para web, desktop, custom y stack
│       ├── ServiceIcon.module.css            # (Nuevo) Marco técnico óptico y estilos de trazo por tema
│       ├── ServiceCard.tsx                   # (Actualizado) Integra ServiceIcon en cabecera de tarjeta
│       └── ServiceCard.module.css            # (Actualizado) Alineación de cabecera con ícono técnico
└── pages/
    └── HomePage.tsx                          # (Actualizado) Conecta activeSection -> FuturisticBackdrop
```

### Dependencias externas
Cero dependencias nuevas.

## 2. Contratos e interfaces

- **`src/domain/sceneChoreography.ts`:**
  ```ts
  export interface SceneChoreographyTarget {
    readonly sculptureOffsetX: number;
    readonly sculptureOffsetY: number;
    readonly cameraOffsetY: number;
    readonly cameraOffsetZ: number;
    readonly rotationY: number;
  }

  export const DEFAULT_CHOREOGRAPHY_TARGET: SceneChoreographyTarget;

  export function normalizeScrollProgress(scrollY: number, maxScroll: number): number;

  export function resolveChoreographyTarget(
    activeSection: string | null,
    scrollProgress: number,
  ): SceneChoreographyTarget;
  ```
- **`src/services/three/futuristicScene.ts`:**
  - `FuturisticSceneOptions` añade `readonly activeSection?: string | null`.
  - `FuturisticSceneController` añade `setActiveSection(sectionId: string | null): void`.
- **`src/services/three/sceneAnimation.ts`:**
  - `update(delta, elapsed, pointer, layout?, choreography?)` con parámetro `choreography` opcional (default `DEFAULT_CHOREOGRAPHY_TARGET`) para retrocompatibilidad total.

## 3. Estrategia de verificación

- `tests/domain/sceneTheme.test.ts`: pruebas puras para `normalizeScrollProgress` (bordes negativos, `maxScroll = 0`, `NaN`, valores válidos) y `resolveChoreographyTarget` en todas las secciones (`inicio`, `servicios`, `proceso`, `contacto`, `null`).
- `tests/services/sceneAnimation.test.ts`: verificar que `animation.update` desplaza progresivamente la escultura y la cámara hacia el target coreográfico de `#proceso`/`#contacto` cuando `delta > 0`, y mantiene la pose estática cuando `delta === 0`.
- `tests/pages/HomePage.test.tsx`: verificar que las tarjetas de servicio renderizan los esquemas SVG técnicos con `aria-hidden="true"` sin afectar nombres accesibles.
- Verificación completa: `npm run typecheck`, `npm test` y `npm run build` antes y después de la refactorización modular.
