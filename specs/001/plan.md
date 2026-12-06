# Plan Técnico 001 — Base del Sitio Personal y Sección Hero Editorial

Plan de implementación correspondiente a `specs/001/spec.md` y alineado con `docs/constitution.md`.

## 1. Enfoque de arquitectura

Se aplica una arquitectura por capas con flujo unidireccional (`pages -> components -> hooks -> services/data -> domain`):

```text
index.html
src/
├── main.tsx                         # Punto de entrada y montaje de App
├── App.tsx                          # Raíz de la aplicación con perfil validado
├── domain/
│   └── profile.ts                   # Tipos, validación pura de perfil, URLs seguras y metadatos de disponibilidad
├── data/
│   └── profile.ts                   # Datos editables del freelancer en español
├── services/
│   └── clipboard.ts                 # Adaptador puro/testeable para copiar al portapapeles
├── hooks/
│   └── useCopyEmail.ts              # Estado de copia ('idle' | 'copied' | 'error') con temporizador seguro
├── components/
│   ├── layout/
│   │   ├── SiteHeader.tsx           # Navegación minimalista + skip link
│   │   ├── SiteHeader.module.css
│   │   ├── SiteFooter.tsx           # Canales directos y enlaces seguros
│   │   └── SiteFooter.module.css
│   └── hero/
│       ├── AvailabilityBadge.tsx    # Insignia semántica de disponibilidad
│       ├── AvailabilityBadge.module.css
│       ├── HeroSection.tsx          # Propuesta de valor, CTAs, pilares y datos clave
│       └── HeroSection.module.css
├── pages/
│   └── HomePage.tsx                 # Composición de la landing editorial
└── styles/
    ├── tokens.css                   # Paleta neutra cálida, tipografía editorial y escalas
    └── global.css                   # Reset accesible, foco visible y utilidades base
```

### Justificación de dependencias externas

Cumpliendo `docs/constitution.md`, se introducen únicamente las dependencias esenciales del stack acordado:

- **Producción:** `react`, `react-dom` (renderizado declarativo por componentes).
- **Desarrollo y build:** `typescript`, `vite`, `@vitejs/plugin-react`, `@types/react`, `@types/react-dom`.
- **Pruebas automatizadas:** `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`.

No se agregan librerías de componentes, CSS-in-JS ni icon packs externos en esta iteración; los iconos necesarios (p. ej. flecha o indicador de copiado) serán SVGs inline accesibles (`aria-hidden="true"`).

## 2. Contratos e interfaces

### Dominio (`src/domain/profile.ts`)

- **Tipos principales:**
  - `AvailabilityStatus = 'available' | 'limited' | 'unavailable'`
  - `SocialLink = { id: string; label: string; href: string; external: boolean }`
  - `HighlightFact = { label: string; value: string }`
  - `FreelancerProfile`: contiene `name`, `brandLabel`, `role`, `availability`, `eyebrow`, `headline`, `subheadline`, `specialties`, `facts`, `contactEmail`, `primaryCta`, `socialLinks`.
- **Funciones puras:**
  - `isSafeHref(href: string): boolean` — permite únicamente esquemas `https:`, `mailto:` o rutas/anclas internas (`#...`, `/...`); rechaza `javascript:`, `data:`, `vbscript:` y cadenas vacías.
  - `isValidEmail(email: string): boolean` — valida estructura básica de correo electrónico.
  - `getAvailabilityMeta(status: AvailabilityStatus): { label: string; tone: 'positive' | 'caution' | 'neutral' }` — traduce el estado a etiqueta editorial en español y tono visual.
  - `buildMailtoHref(email: string, subject?: string): string` — genera un enlace `mailto:` codificado de forma segura.
  - `validateFreelancerProfile(profile: FreelancerProfile): { valid: true } | { valid: false; errors: string[] }` — valida integridad de campos obligatorios, correo y enlaces.

### Servicios y Hooks

- `copyTextToClipboard(text: string, clipboard?: Pick<Clipboard, 'writeText'>): Promise<{ ok: boolean }>` — encapsula `navigator.clipboard.writeText` sin lanzar excepciones no controladas si falta soporte o permiso.
- `useCopyEmail(email: string, resetMs?: number)` — devuelve `{ status, feedbackMessage, copyEmail }`, limpiando el `setTimeout` al desmontar el componente.

### Componentes

- `HomePage` acepta `profile?: FreelancerProfile` (por defecto el perfil de `src/data/profile.ts`), permitiendo probar distintos estados de disponibilidad y configuraciones sin acoplarse a un singleton global.

## 3. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| API `navigator.clipboard` no disponible o bloqueada por permisos del navegador | Medio | Encapsular en `src/services/clipboard.ts`, devolver `{ ok: false }` y anunciar un mensaje útil en `aria-live="polite"` mostrando el correo para copia manual. |
| Inserción accidental de URLs inválidas o esquemas inseguros al editar `src/data/profile.ts` | Alto | Validar el perfil mediante `validateFreelancerProfile` en pruebas automatizadas y en el flujo de dominio. |
| Datos de ejemplo que el usuario quiera reemplazar rápidamente | Bajo | Centralizar todo el contenido editable en un único archivo (`src/data/profile.ts`) con comentarios claros. |
| Acoplamiento que dificulte añadir Portafolio y Contacto en `Spec 002`/`003` | Medio | Mantener `HomePage` como compositor de secciones independientes y tokens compartidos en `src/styles/tokens.css`. |

## 4. Estrategia de verificación

- **Pruebas unitarias de dominio (`tests/domain/profile.test.ts`):**
  - Validación del perfil real exportado en `src/data/profile.ts`.
  - Rechazo de campos vacíos, correos inválidos y enlaces `javascript:` / `data:`.
  - Mapeo exacto de `getAvailabilityMeta` para los 3 estados y construcción de `buildMailtoHref`.
- **Pruebas unitarias de servicio (`tests/services/clipboard.test.ts`):**
  - Éxito al copiar texto y fallo controlado cuando no existe `clipboard` o la promesa es rechazada.
- **Pruebas de integración y accesibilidad (`tests/pages/HomePage.test.tsx`):**
  - Presencia de landmarks (`banner`, `main`, `contentinfo`), un único `<h1>`, insignia de disponibilidad, especialidades y datos clave.
  - Interacción con el CTA secundario de copiar correo (confirmación accesible en `aria-live` y escenario de error).
  - Atributos de seguridad `rel="noopener noreferrer"` en enlaces externos.
- **Verificación técnica completa:**
  - `npm run typecheck` (`tsc --noEmit`)
  - `npm test` (`vitest run`)
  - `npm run build` (`vite build`)
