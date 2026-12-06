import { describe, expect, it } from 'vitest';
import {
  getNextTheme,
  getThemeDisplayLabel,
  getThemeToggleMeta,
  isThemeMode,
  resolveInitialTheme,
} from '../../src/domain/theme';

describe('domain/theme', () => {
  it('identifica valores válidos de ThemeMode', () => {
    expect(isThemeMode('dark')).toBe(true);
    expect(isThemeMode('light')).toBe(true);
    expect(isThemeMode('system')).toBe(false);
    expect(isThemeMode(null)).toBe(false);
  });

  it('prioriza preferencia guardada válida sobre preferencia del sistema', () => {
    expect(resolveInitialTheme('light', true)).toBe('light');
    expect(resolveInitialTheme('dark', false)).toBe('dark');
  });

  it('usa preferencia del sistema si no hay valor guardado y dark por defecto', () => {
    expect(resolveInitialTheme(null, false)).toBe('light');
    expect(resolveInitialTheme(null, true)).toBe('dark');
    expect(resolveInitialTheme('invalid', null)).toBe('dark');
  });

  it('alterna correctamente entre dark y light y expone metadatos accesibles', () => {
    expect(getNextTheme('dark')).toBe('light');
    expect(getNextTheme('light')).toBe('dark');

    expect(getThemeToggleMeta('dark')).toEqual({
      label: 'Modo claro',
      ariaLabel: 'Cambiar a modo claro',
      isDark: true,
    });
    expect(getThemeToggleMeta('light')).toEqual({
      label: 'Modo oscuro',
      ariaLabel: 'Cambiar a modo oscuro',
      isDark: false,
    });

    expect(getThemeDisplayLabel('dark')).toBe('Óptica oscura');
    expect(getThemeDisplayLabel('light')).toBe('Óptica clara');
  });
});
