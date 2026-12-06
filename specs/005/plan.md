# Plan Técnico 005 — Diseño Totalmente Responsive (320px a 1440px+ y Escena 3D Adaptativa)

Plan de implementación correspondiente a `specs/005/spec.md` y alineado con `docs/constitution.md`.

## 1. Enfoque de arquitectura

```text
src/
├── domain/
│   └── sceneTheme.ts                    # (Actualizado) ResponsiveSceneLayout y getResponsiveSceneLayout(width, height)
├── services/
│   └── three/
│       ├── viewportSizing.ts            # (Actualizado) Aplica layout 3D adaptativo (cámara FOV/Z, escultura pos/scale)
│       ├── sceneAnimation.ts            # (Actualizado) Usa baseY/lookAt/parallaxScale dinámicos del layout activo
│       └── futuristicScene.ts           # (Actualizado) Sincroniza encuadre 3D en mount, resize y orientationchange
├── hooks/
│   └── useMobileMenu.ts                 # (Nuevo) Estado abierto/cerrado, cierre por Escape y cierre al pasar a escritorio
├── components/
│   ├── layout/
│   │   ├── MobileNavDrawer.tsx          # (Nuevo) Panel desplegable accesible para navegación móvil
│   │   ├── MobileNavDrawer.module.css
│   │   ├── SiteHeader.tsx               # (Actualizado) Barra compacta + ThemeToggle + botón menú móvil
│   │   ├── SiteHeader.module.css
│   │   └── SiteFooter.module.css        # (Actualizado) Safe-areas y ergonomía táctil móvil
│   ├── hero/
│   │   ├── HeroSection.module.css       # (Actualizado) Tipografía fluida 320px+, text-wrap: balance, breakpoints
│   │   ├── HeroActions.module.css       # (Actualizado) Botones ancho completo y altura táctil >= 44px en móvil
│   │   └── OrbitalTelemetryCard.module.css # (Actualizado) Compactación <= 420px y grilla 2 columnas en tablet
│   └── services/
│       ├── ServicesSection.module.css   # (Actualizado) Espaciado fluido y breakpoints tablet/móvil
│       └── ServiceCard.module.css       # (Actualizado) Objetivos táctiles confortables
├── pages/
│   └── HomePage.module.css              # (Actualizado) min-height: 100dvh
└── styles/
    ├── tokens.css                       # (Actualizado) Safe-area gutter y escala fluida
    └── global.css                       # (Actualizado) 100dvh, scroll-behavior suave respetando reduced-motion
```

### Dependencias externas
Ninguna dependencia nueva.

## 2. Contratos e interfaces

- **`src/domain/sceneTheme.ts`:**
  - `SceneViewportTier = 'mobile' | 'tablet' | 'desktop'`
  - `ResponsiveSceneLayout`: `{ tier, fov, cameraZ, sculptureX, sculptureY, sculptureZ, sculptureScale, lookAtX, lookAtY, lookAtZ, parallaxScale }`
  - `getResponsiveSceneLayout(width: number, height: number): ResponsiveSceneLayout`
- **`src/hooks/useMobileMenu.ts`:**
  - `useMobileMenu(desktopBreakpointPx?: number): { isOpen, toggle, close }`

## 3. Estrategia de verificación

- `tests/domain/sceneTheme.test.ts`: pruebas de `getResponsiveSceneLayout` para móvil vertical, tablet y escritorio + dimensiones inválidas.
- `tests/services/sceneAnimation.test.ts`: verificación de aplicación de layout responsive y actualización de cámara/escultura.
- `tests/pages/HomePage.test.tsx`: verificación del botón de menú móvil (`aria-expanded`, apertura del panel, cierre al hacer clic en enlace, cierre con tecla `Escape`) y regresión completa de `Spec 001`–`004`.
- Verificación completa antes y después del pase de refactorización: `npm run typecheck`, `npm test`, `npm run build`.
