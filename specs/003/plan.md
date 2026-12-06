# Plan Técnico 003 — Fondo Futurista 3D Interactivo con Three.js

Plan de implementación correspondiente a `specs/003/spec.md`, siguiendo las prácticas de la skill `threejs-animation` (Three.js r186) y `docs/constitution.md`.

## 1. Justificación de dependencias externas

Cumpliendo la regla de `docs/constitution.md`, se justifican explícitamente las dos dependencias añadidas:

- **`three` (`^0.186.0`, producción):** Motor 3D estándar WebGL necesario para cumplir la solicitud explícita del titular de implementar un fondo futurista 3D con `THREE.Timer`, `AnimationMixer` y geometría procedural, cargado de forma diferida (dynamic `import()`) para no penalizar el chunk inicial.
- **`@types/three` (`^0.186.0`, desarrollo):** Definiciones de tipos estrictas para mantener `tsc --noEmit` en modo `strict` sin uso de `any`.

## 2. Arquitectura modular en `src/`

```text
src/
├── domain/
│   └── sceneTheme.ts                    # (Nuevo) Paletas 3D dark/light, normalización de puntero y onda procedural pura
├── services/
│   └── three/
│       ├── sceneGeometry.ts             # (Nuevo) Constructores de núcleo geodésico, anillos, grilla y nodos + dispose
│       ├── sceneAnimation.ts            # (Nuevo) Clips AnimationMixer (Quaternion/Number) + onda y paralaje damp
│       └── futuristicScene.ts           # (Nuevo) Orquestador WebGLRenderer, Timer, resize, setTheme y limpieza
├── hooks/
│   └── useReducedMotion.ts              # (Nuevo) Suscripción segura a (prefers-reduced-motion: reduce)
└── components/
    └── background/
        ├── FuturisticBackdrop.tsx       # (Nuevo) Capa fija aria-hidden="true" con carga diferida del motor 3D
        └── FuturisticBackdrop.module.css
```

### Integración con capas existentes
- `HomePage.tsx` renderiza `<FuturisticBackdrop theme={theme} />` como fondo fijo (`z-index: 0`), mientras el contenido principal (`SiteHeader`, `<main>`, `SiteFooter`) se posiciona en `z-index: 1` con superficies translúcidas calibradas para legibilidad en ambos temas.
- `src/styles/global.css` conserva la cuadrícula CSS y el halo cenital como base y fallback inmediato mientras carga el chunk 3D o si WebGL no está disponible.

## 3. Contratos e interfaces

- **`src/domain/sceneTheme.ts`:**
  - `ScenePalette`: `{ fogHex, primaryHex, secondaryHex, gridHex, nodeHex, coreOpacity, ringOpacity, gridOpacity, nodeOpacity, fogDensity }`
  - `getScenePalette(theme: ThemeMode): ScenePalette`
  - `normalizePointer(clientX: number, clientY: number, width: number, height: number): { x: number; y: number }`
  - `computeGridWaveHeight(x: number, z: number, elapsed: number): number`
- **`src/services/three/futuristicScene.ts`:**
  - `FuturisticSceneController`: `{ setTheme(theme: ThemeMode): void; setReducedMotion(reduced: boolean): void; dispose(): void }`
  - `mountFuturisticScene(container: HTMLElement, options: { theme: ThemeMode; reducedMotion: boolean }): FuturisticSceneController | null`

## 4. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Aumento del tamaño del bundle inicial | Medio | Dynamic `import()` dentro de `FuturisticBackdrop` para generar un chunk diferido exclusivo para Three.js. |
| Fallo en `jsdom` o equipos sin soporte WebGL | Alto | Validación defensiva y `try/catch` en `mountFuturisticScene` devolviendo `null` con degradación limpia al fondo CSS. |
| Fugas de memoria GPU en React StrictMode (doble montaje en dev) | Alto | Cancelación por bandera `disposed` en carga asíncrona + `dispose()` completo de geometrías, materiales, `Timer`, `AnimationMixer` y `WebGLRenderer`. |
| Mareo o distracción visual | Medio | Paleta sobria, desplazamiento focal hacia el cuadrante derecho, `pointer-events: none` y pausa total bajo `prefers-reduced-motion: reduce`. |

## 5. Estrategia de verificación

- `tests/domain/sceneTheme.test.ts`: verificación de paletas `dark`/`light`, normalización acotada de puntero y cálculo determinista de onda procedural.
- `tests/services/sceneAnimation.test.ts`: verificación de construcción de `AnimationClip` válidos (`clip.validate() === true`) y limpieza segura de recursos de geometría/mixer sin requerir contexto WebGL.
- `tests/pages/HomePage.test.tsx`: verificación de montaje accesible de `FuturisticBackdrop` (`aria-hidden="true"`), ausencia de errores en `jsdom` sin WebGL y regresión completa de `Spec 001` y `Spec 002`.
- Comandos: `npm run typecheck`, `npm test` y `npm run build` (verificando además la separación del chunk 3D en `dist/`).
