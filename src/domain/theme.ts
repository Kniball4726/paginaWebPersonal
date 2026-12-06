export type ThemeMode = 'dark' | 'light';

export interface ThemeToggleMeta {
  readonly label: string;
  readonly ariaLabel: string;
  readonly isDark: boolean;
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'dark' || value === 'light';
}

export function resolveInitialTheme(
  stored: string | null,
  prefersDark: boolean | null,
): ThemeMode {
  if (isThemeMode(stored)) {
    return stored;
  }

  if (prefersDark === false) {
    return 'light';
  }

  return 'dark';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function getThemeDisplayLabel(current: ThemeMode): string {
  return current === 'dark' ? 'Óptica oscura' : 'Óptica clara';
}

export function getThemeToggleMeta(current: ThemeMode): ThemeToggleMeta {
  if (current === 'dark') {
    return {
      label: 'Modo claro',
      ariaLabel: 'Cambiar a modo claro',
      isDark: true,
    };
  }

  return {
    label: 'Modo oscuro',
    ariaLabel: 'Cambiar a modo oscuro',
    isDark: false,
  };
}
