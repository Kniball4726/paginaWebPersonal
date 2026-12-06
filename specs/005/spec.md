# Spec 005 — Diseño Totalmente Responsive (320px a 1440px+ y Escena 3D Adaptativa)

- **ID:** `005`
- **Tipo:** Aplicación Web (Responsividad integral UI + 3D)
- **Estado:** Implementada y verificada
- **Fecha:** 2026-12-06

## 1. Resumen del problema

Aunque la interfaz actual cuenta con reglas responsive básicas, en pantallas móviles estrechas (`320px`–`480px`) y tablets (`600px`–`960px`) existen oportunidades críticas de mejora: el encabezado apila varios enlaces en un solo renglón, los botones del Hero no se optimizan para uso con pulgar, la ficha lateral se vuelve demasiado alta en tablet y la escultura 3D de Three.js (ubicada en `x = 2.35`) queda parcialmente fuera de encuadre en dispositivos en orientación vertical (portrait).

## 2. Objetivos

- Garantizar una experiencia **100% responsive y sin desbordamiento horizontal** desde `320px` (móvil compacto) hasta `1440px+` (pantallas anchas), respetando áreas seguras (`env(safe-area-inset-*)`) y `100dvh`.
- Incorporar una **navegación móvil accesible** (`<= 720px`) con botón hamburguesa (`aria-expanded`, `aria-controls`, cierre con tecla `Escape`, cierre al pulsar un enlace y cierre automático al volver a escritorio), manteniendo el botón de Dark Mode siempre accesible a un toque.
- Optimizar ergonomía táctil (objetivos interactivos `>= 44px`, CTAs del Hero en ancho completo en móvil, tipografía fluida `clamp()` con `text-wrap: balance`, grilla intermedia de 2 columnas para la ficha en tablet).
- Hacer **responsive el encuadre de la escena 3D en Three.js** (`mobile`, `tablet`, `desktop`) ajustando posición, escala, FOV, distancia de cámara y punto de mira dinámicamente al redimensionar o rotar la pantalla.

## 3. No objetivos (fuera de alcance en Spec 005)

- Librerías externas de navegación, gestos táctiles o frameworks CSS.
- Cambios en el contenido o estructura de datos de `profile.ts` o `services.ts`.

## 4. Requisitos funcionales

- **RF-01 (Navegación móvil accesible):** En viewports móviles (`<= 720px`), `SiteHeader` debe ocultar la fila de enlaces inline y mostrar un botón de menú accesible junto al botón de tema (`ThemeToggle`). Al activarlo, despliega un panel de navegación con `Servicios`, `Canales` y `Contactar`, que se cierra al seleccionar un enlace, al presionar `Escape` o al superar el breakpoint de escritorio.
- **RF-02 (Ergonomía móvil en Hero y Servicios):**
  - Titular principal con escala fluida segura desde `320px` (`clamp(1.85rem, 5.2vw, 3.65rem)`) y `text-wrap: balance`.
  - Botones de `HeroActions` a ancho completo en móvil (`<= 520px`) con altura mínima cómoda (`>= 44px`).
  - `OrbitalTelemetryCard` adapta el tamaño del reloj/icono orbital en pantallas estrechas y usa grilla de 2 columnas en tablet (`560px`–`880px`).
  - `ServicesSection` y `SiteFooter` adaptan espaciado, columnas y enlaces táctiles limpiamente en todos los breakpoints.
- **RF-03 (Encuadre 3D adaptativo en Three.js):** `src/domain/sceneTheme.ts` debe calcular el perfil de encuadre 3D (`getResponsiveSceneLayout(width, height)`) diferenciando `mobile`, `tablet` y `desktop`, y `src/services/three/` debe aplicarlo al iniciar y en cada evento `resize` / cambio de orientación.
- **RF-04 (Viewport moderno y safe-areas):** Uso de `min-height: 100dvh` (con fallback `100vh`) y respeto de `env(safe-area-inset-*)` en encabezado, contenedor y pie de página.

## 5. Requisitos no funcionales

- **RNF-01 (Accesibilidad WCAG 2.1 AA):** `aria-expanded`, `aria-controls`, manejo de teclado (`Escape`), foco visible y objetivos táctiles accesibles en todos los viewports.
- **RNF-02 (Cero regresiones):** Conservación total de `Spec 001`–`004` y pruebas automatizadas en verde.
- **RNF-03 (Modularidad):** Hook dedicado `useMobileMenu`, componente `MobileMenuButton` / `MobileNavPanel` cohesivos y pase obligatorio de refactorización modular.

## 6. Criterios de aceptación

- [x] **CA-01:** Dadas distintas resoluciones (`360x800` móvil vertical, `768x1024` tablet, `1440x900` escritorio), cuando se invoca `getResponsiveSceneLayout(width, height)`, entonces devuelve encuadres 3D diferenciados (`mobile`, `tablet`, `desktop`) manteniendo la escultura centrada/visible en móvil y lateral en escritorio.
- [x] **CA-02:** Dado un visitante que abre el menú móvil en `SiteHeader`, cuando pulsa el botón de menú, entonces `aria-expanded` cambia a `"true"` y se muestran los enlaces móviles; al pulsar un enlace o la tecla `Escape`, el menú se cierra (`aria-expanded="false"`).
- [x] **CA-03:** Dado el código CSS responsive completo, entonces no existen anchos fijos que generen desbordamiento horizontal en `320px`, se respeta `100dvh` y las áreas seguras `safe-area-inset`.
- [x] **CA-04:** Dado el proyecto refactorizado al cierre de la iteración, cuando se ejecutan `npm run typecheck`, `npm test` y `npm run build`, entonces todos finalizan con código `0`.
