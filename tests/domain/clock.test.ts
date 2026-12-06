import { describe, expect, it } from 'vitest';
import { formatArgentinaTime } from '../../src/domain/clock';

describe('domain/clock', () => {
  it('formatea una fecha UTC a la hora de Argentina (GMT-3) en formato HH:MM', () => {
    const utcDate = new Date('2026-12-06T02:45:00.000Z');
    expect(formatArgentinaTime(utcDate)).toBe('23:45');
  });

  it('devuelve marcador seguro ante fechas inválidas', () => {
    expect(formatArgentinaTime(new Date('invalid-date'))).toBe('--:--');
  });
});
