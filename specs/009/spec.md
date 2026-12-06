# Spec 009 — Iconografía Técnica CAD en Servicios y Coreografía 3D Reactiva al Scroll

- **ID:** `009`
- **Tipo:** Aplicación Web (Anclaje visual técnico e integración narrativa de la escena 3D)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Aunque la `Spec 008` mejoró significativamente el ritmo entre Hero, Servicios y Proceso, existen dos oportunidades visuales de alto impacto para consolidar la estética de **precisión óptica**:

1. Las 3 tarjetas de pilares en `#servicios` (`ServiceCard`) son 100% texto; carecen de un anclaje visual esquemático que permita distinguir instantáneamente Web, Escritorio y Software a medida al escanear.
2. La escena 3D de Three.js (`FuturisticBackdrop`) solo responde al movimiento del puntero, permaneciendo en la misma posición sin acompañar el recorrido vertical entre `#inicio`, `#servicios`, `#proceso` y `#contacto`.

## 2. Objetivos

- Incorporar **micro-esquemas SVG técnicos minimalistas** (estilo CAD / precisión óptica, sin dependencias externas) en `ServiceCard` para cada categoría (`web`, `desktop`, `custom`, con soporte también para `stack`).
- Conectar la escena 3D (`FuturisticBackdrop` → `futuristicScene` → `sceneAnimation`) con la **sección activa (`activeSection`) y el progreso de scroll**, logrando un desplazamiento suave amortiguado (`THREE.MathUtils.damp`) que acompañe cada sección en desktop/tablet y respete estrictamente `prefers-reduced-motion`.

## 3. No objetivos (fuera de alcance en Spec 009)

- Librerías de íconos externas (Lucide, FontAwesome, etc.) o ilustraciones pesadas.
- Scroll-jacking o bloqueo de desplazamiento nativo del navegador.
- Sección `#proyectos` (planificada para `Spec 010`) y Favicon / Open Graph (planificada para `Spec 011`).

## 4. Requisitos funcionales

- **RF-01 (Iconografía técnica SVG en Servicios):**
  - Crear `src/components/services/ServiceIcon.tsx` + estilos modulares con esquemas SVG geométricos (`aria-hidden="true"`, trazo fino con tokens `--color-accent` y `--color-orbital-stroke`) diferenciados para `web`, `desktop`, `custom` y `stack`.
  - Integrar `ServiceIcon` en la cabecera de cada `ServiceCard` sin alterar la jerarquía semántica (`h3`) ni incrementar el peso visual.
- **RF-02 (Modelo puro de coreografía 3D por sección y scroll):**
  - Crear `src/domain/sceneChoreography.ts` con:
    - `normalizeScrollProgress(scrollY, maxScroll): number` acotado en `[0, 1]`.
    - `resolveChoreographyTarget(activeSection, scrollProgress): SceneChoreographyTarget` con poses suaves para `inicio`, `servicios`, `proceso` y `contacto`/`canales`.
- **RF-03 (Integración reactiva en Three.js y React):**
  - Pasar `activeSection` desde `HomePage` hacia `FuturisticBackdrop`.
  - Extender `FuturisticSceneController` con `setActiveSection(sectionId: string | null)` y listener pasivo de `scroll` debidamente limpiado en `dispose()`.
  - Aplicar interpolación independiente del framerate (`THREE.MathUtils.damp`) en `sceneAnimation.update(...)` escalada por `layout.parallaxScale` para mantener calma en móvil.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad y `prefers-reduced-motion`):** Los esquemas SVG son puramente decorativos (`aria-hidden="true"`). Cuando `prefers-reduced-motion: reduce` está activo, la escena 3D conserva su fotograma estático sin animaciones ni desplazamientos por scroll.
- **RNF-02 (Rendimiento):** Listener de scroll `passive: true`, cero asignaciones por frame en el bucle de render y cero dependencias nuevas.
- **RNF-03 (Modularidad SRP):** Mantener todos los módulos nuevos y modificados concisos (referencia ≤ 150 líneas) y ejecutar pase obligatorio de refactorización modular.

## 6. Criterios de aceptación

- [x] **CA-01:** `ServiceCard` renderiza el micro-esquema SVG técnico correspondiente a cada categoría con `aria-hidden="true"` y contraste adecuado en modo oscuro y claro.
- [x] **CA-02:** `domain/sceneChoreography.ts` acota `scrollProgress` en `[0, 1]` y devuelve poses diferenciadas y válidas para `inicio`, `servicios`, `proceso` y `contacto`.
- [x] **CA-03:** `sceneAnimation.update` aplica suavemente el desplazamiento coreográfico usando `THREE.MathUtils.damp` y conserva compatibilidad si no se pasa `choreography`.
- [x] **CA-04:** `FuturisticBackdrop` acepta `activeSection` desde `HomePage` y lo propaga al controlador 3D sin romper degradación silenciosa cuando no hay WebGL.
- [x] **CA-05:** Tras la refactorización modular, `npm run typecheck`, `npm test` y `npm run build` finalizan con código `0`.
