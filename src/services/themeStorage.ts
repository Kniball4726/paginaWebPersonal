import type { ThemeMode } from '../domain/theme';

export const THEME_STORAGE_KEY = 'gr-theme-mode';

export interface ThemeStorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function readStoredTheme(storage?: ThemeStorageAdapter): string | null {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    return target ? target.getItem(THEME_STORAGE_KEY) : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme: ThemeMode, storage?: ThemeStorageAdapter): boolean {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) {
      return false;
    }
    target.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function detectSystemPrefersDark(
  matchMediaFn?: (query: string) => { matches: boolean },
): boolean | null {
  try {
    const resolver =
      matchMediaFn ??
      (typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? (query: string) => window.matchMedia(query)
        : undefined);

    if (!resolver) {
      return null;
    }

    if (resolver('(prefers-color-scheme: dark)').matches) {
      return true;
    }

    if (resolver('(prefers-color-scheme: light)').matches) {
      return false;
    }

    return null;
  } catch {
    return null;
  }
}

export function applyThemeToDocument(
  theme: ThemeMode,
  root: HTMLElement | null = typeof document !== 'undefined' ? document.documentElement : null,
): void {
  if (!root) {
    return;
  }

  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}
