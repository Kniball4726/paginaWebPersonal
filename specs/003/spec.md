# Spec 003 — Fondo Futurista 3D Interactivo con Three.js

- **ID:** `003`
- **Tipo:** Aplicación Web (Capa visual 3D de fondo con WebGL / Three.js)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-05

## 1. Resumen del problema

El sitio personal ya cuenta con una identidad futurista de precisión óptica y un botón persistente de Dark Mode / Light Mode (`Spec 002`). El titular solicita elevar el fondo de la página con un **entorno futurista 3D animado mediante Three.js** que aporte profundidad espacial sin comprometer la legibilidad del contenido, el rendimiento ni la accesibilidad.

## 2. Objetivos

- Incorporar un **fondo 3D futurista en tiempo real** usando Three.js (`WebGLRenderer`, `THREE.Timer`, `AnimationMixer` con `AnimationClip` y movimiento procedural amortiguado con `THREE.MathUtils.damp`).
- Sincronizar dinámicamente la paleta, niebla y luminosidad de la escena 3D con el **Dark Mode (`dark`)** y **Light Mode (`light`)** sin recrear el contexto WebGL.
- Aislar el peso de Three.js mediante **carga diferida (code-splitting)** y garantizar un **fallback silencioso** cuando WebGL no esté disponible (por ejemplo, navegadores antiguos o entornos de prueba `jsdom`).
- Respetar estrictamente `prefers-reduced-motion: reduce` (renderizando un único cuadro estático sin bucle continuo) y liberar el 100% de recursos GPU/DOM al desmontar.

## 3. No objetivos (fuera de alcance en Spec 003)

- Modelos glTF externos pesados o texturas rasterizadas de varios megabytes.
- Controles de órbita invasivos (`OrbitControls`) que secuestren el scroll o la selección de texto del usuario.
- Efectos de post-procesado pesados que degraden la fluidez en equipos portátiles o móviles.

## 4. Requisitos funcionales

- **RF-01 (Escena 3D futurista coherente):** El fondo debe renderizar una composición arquitectónica futurista compuesta por:
  - Un núcleo geodésico wire-optical y cristal interno animados mediante `THREE.AnimationMixer` y `AnimationClip` (`QuaternionKeyframeTrack` y `NumberKeyframeTrack`).
  - Anillos giroscópicos orbitales en planos inclinados con rotación continua controlada por clips de animación.
  - Una malla espacial de horizonte con ondulación procedural sutil independiente del framerate (`THREE.Timer`).
  - Un campo disperso de nodos espaciales en profundidad.
- **RF-02 (Sincronización con Dark Mode / Light Mode):** Al alternar el botón de tema en `SiteHeader`, la escena 3D debe actualizar sus colores de fondo/niebla, acento óptico, líneas y opacidad en tiempo real según la paleta definida en `src/domain/sceneTheme.ts`.
- **RF-03 (Interacción sutil por puntero):** El movimiento del puntero debe producir un paralaje suave y acotado de la cámara mediante `THREE.MathUtils.damp`, sin bloquear clics ni scroll (`pointer-events: none`).
- **RF-04 (Accesibilidad y movimiento reducido):** El contenedor 3D debe llevar `aria-hidden="true"`, situarse detrás del contenido principal (`z-index: 0`) y, cuando `prefers-reduced-motion: reduce` esté activo, renderizar un cuadro estático limpio y detener `setAnimationLoop`.
- **RF-05 (Resiliencia y limpieza de recursos):** Si WebGL no está disponible o falla su creación, la aplicación debe degradar de forma silenciosa al fondo CSS existente sin lanzar errores. Al desmontar, deben liberarse geometrías, materiales, `AnimationMixer`, `Timer`, listeners y el `WebGLRenderer`.

## 5. Requisitos no funcionales

- **RNF-01 (Rendimiento y code-splitting):** Carga diferida de Three.js para mantener ligero el chunk inicial de React; `pixelRatio` limitado a `Math.min(window.devicePixelRatio, 2)`.
- **RNF-02 (Legibilidad WCAG AA):** La composición 3D y la niebla de profundidad deben mantener un contraste limpio detrás del texto tanto en modo oscuro como en modo claro.
- **RNF-03 (Arquitectura modular y regla post-feature):** Separación estricta entre dominio puro (`src/domain/sceneTheme.ts`), motor 3D modular (`src/services/three/`), hooks (`src/hooks/useReducedMotion.ts`) y presentación (`src/components/background/FuturisticBackdrop.tsx`), seguida de pase obligatorio de refactorización modular.

## 6. Criterios de aceptación

- [x] **CA-01:** Dada una selección de tema (`dark` o `light`), cuando se consulta `getScenePalette(theme)`, entonces devuelve colores y opacidades calibrados distintos para cada modo.
- [x] **CA-02:** Dadas coordenadas de puntero y dimensiones de viewport, cuando se normalizan en `src/domain/sceneTheme.ts`, entonces quedan acotadas al rango `[-1, 1]` incluso ante dimensiones inválidas o fuera de rango.
- [x] **CA-03:** Dado un entorno donde `WebGL` no está disponible (como `jsdom`), cuando se renderiza `HomePage`, entonces `FuturisticBackdrop` monta con `aria-hidden="true"` sin errores no controlados y todas las funcionalidades de `Spec 001` y `Spec 002` continúan operando normalmente.
- [x] **CA-04:** Dado el motor 3D en `src/services/three/`, cuando se revisa su ciclo de animación, entonces utiliza `THREE.Timer` (`timer.connect(document)`, `timer.update()`), `AnimationMixer`, `THREE.MathUtils.damp`, `renderer.setAnimationLoop` y limpieza completa en `dispose()`.
- [x] **CA-05:** Dado el proyecto completo tras el pase de refactorización modular, cuando se ejecutan `npm run typecheck`, `npm test` y `npm run build`, entonces todos finalizan con código `0` y Vite separa Three.js en un chunk independiente.
