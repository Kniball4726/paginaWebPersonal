import { describe, expect, it, vi } from 'vitest';
import {
  applyThemeToDocument,
  detectSystemPrefersDark,
  readStoredTheme,
  THEME_STORAGE_KEY,
  writeStoredTheme,
} from '../../src/services/themeStorage';

describe('services/themeStorage', () => {
  it('lee y escribe el tema en el storage proporcionado', () => {
    const map = new Map<string, string>();
    const storage = {
      getItem: (key: string) => map.get(key) ?? null,
      setItem: (key: string, value: string) => {
        map.set(key, value);
      },
    };

    expect(readStoredTheme(storage)).toBeNull();
    expect(writeStoredTheme('light', storage)).toBe(true);
    expect(map.get(THEME_STORAGE_KEY)).toBe('light');
    expect(readStoredTheme(storage)).toBe('light');
  });

  it('maneja errores de storage sin lanzar excepciones', () => {
    const brokenStorage = {
      getItem: vi.fn(() => {
        throw new Error('Blocked');
      }),
      setItem: vi.fn(() => {
        throw new Error('Quota exceeded');
      }),
    };

    expect(readStoredTheme(brokenStorage)).toBeNull();
    expect(writeStoredTheme('dark', brokenStorage)).toBe(false);
  });

  it('detecta preferencia del sistema y aplica data-theme en el elemento raíz', () => {
    expect(detectSystemPrefersDark((q) => ({ matches: q.includes('dark') }))).toBe(true);
    expect(detectSystemPrefersDark((q) => ({ matches: q.includes('light') }))).toBe(false);
    expect(detectSystemPrefersDark(() => ({ matches: false }))).toBeNull();

    const root = document.createElement('html');
    applyThemeToDocument('light', root);
    expect(root.dataset.theme).toBe('light');
    expect(root.style.colorScheme).toBe('light');
  });
});
