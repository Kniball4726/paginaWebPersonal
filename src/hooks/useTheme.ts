import { useCallback, useEffect, useState } from 'react';
import { getNextTheme, resolveInitialTheme, type ThemeMode } from '../domain/theme';
import {
  applyThemeToDocument,
  detectSystemPrefersDark,
  readStoredTheme,
  writeStoredTheme,
  type ThemeStorageAdapter,
} from '../services/themeStorage';

export interface UseThemeOptions {
  readonly initialTheme?: ThemeMode;
  readonly storage?: ThemeStorageAdapter;
}

export interface UseThemeResult {
  readonly theme: ThemeMode;
  readonly toggleTheme: () => void;
}

export function useTheme(options: UseThemeOptions = {}): UseThemeResult {
  const { initialTheme, storage } = options;

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (initialTheme) {
      return initialTheme;
    }
    return resolveInitialTheme(readStoredTheme(storage), detectSystemPrefersDark());
  });

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = getNextTheme(theme);
    writeStoredTheme(next, storage);
    setTheme(next);
  }, [storage, theme]);

  return { theme, toggleTheme };
}
