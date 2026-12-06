# Plan Técnico 002 — Rediseño Futurista de Precisión Óptica y Botón de Dark Mode

Plan de implementación correspondiente a `specs/002/spec.md`, aplicando la skill `frontend-design` y respetando `docs/constitution.md`.

## 1. Diseño visual (Plan revisado contra clichés)

- **Paleta dual:**
  - **Dark (`data-theme="dark"` — Obsidiana Óptica):** canvas `#090D14`, superficie `#101724`, superficie elevada `#172133`, tinta principal `#ECF2FA`, tinta secundaria `#9FB0C8`, acento óptico `#38BDF8` (texto sobre acento `#04131C`).
  - **Light (`data-theme="light"` — Porcelana Titanio):** canvas `#F3F6FA`, superficie `#FFFFFF`, superficie elevada `#E8EEF6`, tinta principal `#0B1320`, tinta secundaria `#3E4E66`, acento óptico `#0369A1` (texto sobre acento `#FFFFFF`).
- **Tipografía:** `Space Grotesk` (titulares, marca e indicadores numéricos con `tabular-nums`) + `IBM Plex Sans` (cuerpo y navegación). Sin etiquetas ALL-CAPS decorativas ni fuentes monospace para metadatos pequeños.
- **Punto focal único:** Panel de telemetría orbital (`OrbitalTelemetryCard`) a la derecha del Hero con arcos orbitales SVG sobrios que reaccionan a la polaridad del tema y muestran la hora local de Argentina (GMT-3) junto a la ficha profesional.
- **Movimiento:** Una única transición sutil de entrada del escenario Hero y respuesta táctil al cambiar de tema o copiar correo, totalmente desactivada bajo `prefers-reduced-motion: reduce`.

## 2. Arquitectura modular en `src/`

```text
src/
├── domain/
│   ├── links.ts                    # (Existente) Validación de URLs y correo
│   ├── profile.ts                  # (Existente) Contrato y validación del perfil
│   ├── theme.ts                    # (Nuevo) ThemeMode, resolución pura y metadatos del toggle
│   └── clock.ts                    # (Nuevo) Formateo puro de hora local Argentina (GMT-3)
├── services/
│   ├── clipboard.ts                # (Existente) Adaptador portapapeles
│   └── themeStorage.ts             # (Nuevo) Lectura/escritura segura en localStorage y DOM data-theme
├── hooks/
│   ├── useCopyEmail.ts             # (Existente) Estado de copia de correo
│   ├── useTheme.ts                 # (Nuevo) Estado y toggle de tema sincronizado con DOM/storage
│   └── useArgentinaClock.ts        # (Nuevo) Reloj ligero actualizado cada 30s con limpieza
├── components/
│   ├── common/
│   │   ├── SafeLink.tsx            # (Existente) Enlaces seguros
│   │   ├── ThemeToggle.tsx         # (Nuevo) Botón accesible Dark/Light con icono sol/luna
│   │   └── ThemeToggle.module.css
│   ├── layout/
│   │   ├── SiteHeader.tsx          # (Actualizado) Integra ThemeToggle y navegación limpia
│   │   ├── SiteHeader.module.css
│   │   ├── SiteFooter.tsx          # (Actualizado) Estética futurista sobria
│   │   └── SiteFooter.module.css
│   └── hero/
│       ├── AvailabilityBadge.tsx   # (Actualizado) Indicador óptico con pulso sobrio
│       ├── AvailabilityBadge.module.css
│       ├── HeroActions.tsx         # (Actualizado) CTAs voz activa sin flechas decorativas
│       ├── HeroActions.module.css
│       ├── OrbitalTelemetryCard.tsx# (Nuevo) Panel focal futurista + reloj AR + ficha profesional
│       ├── OrbitalTelemetryCard.module.css
│       ├── HeroSection.tsx         # (Actualizado) Composición asimétrica futurista
│       └── HeroSection.module.css
├── pages/
│   ├── HomePage.tsx                # (Actualizado) Conecta useTheme con SiteHeader
│   └── HomePage.module.css
└── styles/
    ├── tokens.css                  # (Actualizado) Tokens duales [data-theme="dark" | "light"]
    └── global.css                  # (Actualizado) Atmósfera óptica de cuadrícula sutil y accesibilidad
```

### Dependencias externas
Cero dependencias nuevas. Se utilizan únicamente APIs estándar del navegador (`localStorage`, `matchMedia`, `Intl.DateTimeFormat`) y CSS moderno.

## 3. Contratos e interfaces

- `src/domain/theme.ts`:
  - `ThemeMode = 'dark' | 'light'`
  - `isThemeMode(value: unknown): value is ThemeMode`
  - `resolveInitialTheme(stored: string | null, prefersDark: boolean | null): ThemeMode` (si hay `stored` válido lo usa; si no, usa `'light'` cuando `prefersDark === false`, y `'dark'` por defecto para honrar la estética futurista).
  - `getNextTheme(current: ThemeMode): ThemeMode`
  - `getThemeToggleMeta(current: ThemeMode): { label: string; ariaLabel: string; isDark: boolean }`
- `src/domain/clock.ts`:
  - `formatArgentinaTime(date: Date): string` — devuelve `HH:MM` en `America/Argentina/Buenos_Aires`.
- `src/services/themeStorage.ts`:
  - `THEME_STORAGE_KEY = 'gr-theme-mode'`
  - `readStoredTheme(storage?): string | null`
  - `writeStoredTheme(theme: ThemeMode, storage?): boolean`
  - `detectSystemPrefersDark(matchMediaFn?): boolean | null`
  - `applyThemeToDocument(theme: ThemeMode, root?): void`

## 4. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
| --- | --- | --- |
| Destello de tema incorrecto al recargar (FOUC) | Medio | Script inline mínimo en `index.html` que aplica `data-theme` antes de montar React. |
| Contraste insuficiente en modo oscuro o claro | Alto | Tokens seleccionados con contraste ≥ 4.5:1 en ambos modos y pruebas de atributos accesibles. |
| Error si `localStorage` está deshabilitado o bloqueado | Medio | Bloques `try/catch` encapsulados en `src/services/themeStorage.ts` con pruebas dedicadas. |

## 5. Estrategia de verificación

- `tests/domain/theme.test.ts`: resolución de tema inicial, transición `dark <-> light` y metadatos del botón.
- `tests/domain/clock.test.ts`: formateo determinista en zona horaria de Argentina (`GMT-3`).
- `tests/services/themeStorage.test.ts`: lectura/escritura segura y fallback cuando `storage` lanza error.
- `tests/pages/HomePage.test.tsx`: verificación del botón de Dark Mode (toggle, `aria-pressed`, `data-theme`, persistencia), panel de telemetría con hora de Argentina y regresión completa de `Spec 001`.
- Comandos finales: `npm run typecheck`, `npm test` y `npm run build` (antes y después del pase de refactorización modular).
