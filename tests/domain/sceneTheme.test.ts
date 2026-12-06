import { describe, expect, it } from 'vitest';
import {
  computeGridWaveHeight,
  getResponsiveSceneLayout,
  getScenePalette,
  normalizePointer,
  normalizeScrollProgress,
  resolveChoreographyTarget,
} from '../../src/domain/sceneTheme';

describe('domain/sceneTheme', () => {
  it('devuelve paletas 3D calibradas y distintas para dark y light', () => {
    const dark = getScenePalette('dark');
    const light = getScenePalette('light');

    expect(dark.fogHex).toBe(0x090d14);
    expect(light.fogHex).toBe(0xf3f6fa);
    expect(dark.primaryHex).not.toBe(light.primaryHex);
    expect(dark.wireOpacity).toBeGreaterThan(0);
    expect(light.wireOpacity).toBeGreaterThan(0);
  });

  it('normaliza y acota coordenadas de puntero al rango [-1, 1]', () => {
    expect(normalizePointer(500, 250, 1000, 500)).toEqual({ x: 0, y: 0 });
    expect(normalizePointer(1000, 0, 1000, 500)).toEqual({ x: 1, y: 1 });
    expect(normalizePointer(0, 500, 1000, 500)).toEqual({ x: -1, y: -1 });
    expect(normalizePointer(9999, -9999, 1000, 500)).toEqual({ x: 1, y: 1 });
    expect(normalizePointer(100, 100, 0, 500)).toEqual({ x: 0, y: 0 });
  });

  it('calcula alturas finitas y deterministas para la malla procedural del horizonte', () => {
    const h1 = computeGridWaveHeight(2, -3, 1.5);
    const h2 = computeGridWaveHeight(2, -3, 1.5);

    expect(Number.isFinite(h1)).toBe(true);
    expect(h1).toBe(h2);
    expect(Math.abs(h1)).toBeLessThanOrEqual(0.41);
  });

  it('selecciona el encuadre 3D responsive correcto para móvil, tablet y escritorio', () => {
    const mobile = getResponsiveSceneLayout(360, 800);
    const portraitTablet = getResponsiveSceneLayout(768, 1024);
    const landscapeTablet = getResponsiveSceneLayout(840, 700);
    const desktop = getResponsiveSceneLayout(1440, 900);
    const fallback = getResponsiveSceneLayout(0, -10);

    expect(mobile.tier).toBe('mobile');
    expect(mobile.sculptureX).toBe(0);
    expect(mobile.sculptureScale).toBeLessThan(desktop.sculptureScale);

    expect(portraitTablet.tier).toBe('mobile');
    expect(landscapeTablet.tier).toBe('tablet');
    expect(desktop.tier).toBe('desktop');
    expect(desktop.sculptureX).toBeGreaterThan(landscapeTablet.sculptureX);
    expect(fallback.tier).toBe('desktop');
  });

  it('normaliza el progreso de scroll y calcula poses coreográficas suaves por sección', () => {
    expect(normalizeScrollProgress(0, 1000)).toBe(0);
    expect(normalizeScrollProgress(500, 1000)).toBe(0.5);
    expect(normalizeScrollProgress(1500, 1000)).toBe(1);
    expect(normalizeScrollProgress(-50, 1000)).toBe(0);
    expect(normalizeScrollProgress(100, 0)).toBe(0);
    expect(normalizeScrollProgress(Number.NaN, 1000)).toBe(0);

    const inicioPose = resolveChoreographyTarget('inicio', 0);
    const serviciosPose = resolveChoreographyTarget('servicios', 0.35);
    const procesoPose = resolveChoreographyTarget('proceso', 0.65);
    const contactoPose = resolveChoreographyTarget('contacto', 1);

    expect(serviciosPose.sculptureOffsetX).toBeLessThan(inicioPose.sculptureOffsetX);
    expect(procesoPose.sculptureOffsetX).toBeLessThan(serviciosPose.sculptureOffsetX);
    expect(contactoPose.sculptureOffsetX).toBeLessThan(procesoPose.sculptureOffsetX);
    expect(contactoPose.rotationY).toBeGreaterThan(inicioPose.rotationY);
  });
});
