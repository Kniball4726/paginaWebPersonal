import { describe, expect, it, vi } from 'vitest';
import { copyTextToClipboard } from '../../src/services/clipboard';

describe('services/clipboard', () => {
  it('devuelve { ok: true } cuando writeText resuelve correctamente', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const result = await copyTextToClipboard('glrd4726ml@gmail.com', { writeText });

    expect(writeText).toHaveBeenCalledWith('glrd4726ml@gmail.com');
    expect(result).toEqual({ ok: true });
  });

  it('devuelve { ok: false } sin lanzar error cuando writeText falla', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'));
    const result = await copyTextToClipboard('glrd4726ml@gmail.com', { writeText });

    expect(result).toEqual({ ok: false });
  });

  it('devuelve { ok: false } cuando no existe implementación de portapapeles', async () => {
    const originalClipboard = navigator.clipboard;
    Object.defineProperty(navigator, 'clipboard', {
      value: undefined,
      configurable: true,
    });

    try {
      const result = await copyTextToClipboard('glrd4726ml@gmail.com');
      expect(result).toEqual({ ok: false });
    } finally {
      Object.defineProperty(navigator, 'clipboard', {
        value: originalClipboard,
        configurable: true,
      });
    }
  });
});
