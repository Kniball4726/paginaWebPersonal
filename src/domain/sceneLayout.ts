export interface NormalizedPointer {
  readonly x: number;
  readonly y: number;
}

export type SceneViewportTier = 'mobile' | 'tablet' | 'desktop';

export interface ResponsiveSceneLayout {
  readonly tier: SceneViewportTier;
  readonly fov: number;
  readonly cameraZ: number;
  readonly sculptureX: number;
  readonly sculptureY: number;
  readonly sculptureZ: number;
  readonly sculptureScale: number;
  readonly lookAtX: number;
  readonly lookAtY: number;
  readonly lookAtZ: number;
  readonly parallaxScale: number;
}

const MOBILE_LAYOUT: ResponsiveSceneLayout = {
  tier: 'mobile',
  fov: 54,
  cameraZ: 9.2,
  sculptureX: 0,
  sculptureY: 0.72,
  sculptureZ: -2.2,
  sculptureScale: 0.68,
  lookAtX: 0,
  lookAtY: 0.15,
  lookAtZ: -2.1,
  parallaxScale: 0.25,
};

const TABLET_LAYOUT: ResponsiveSceneLayout = {
  tier: 'tablet',
  fov: 50,
  cameraZ: 8.4,
  sculptureX: 1.05,
  sculptureY: 0.45,
  sculptureZ: -1.9,
  sculptureScale: 0.84,
  lookAtX: 0.35,
  lookAtY: 0.08,
  lookAtZ: -2.1,
  parallaxScale: 0.65,
};

const DESKTOP_LAYOUT: ResponsiveSceneLayout = {
  tier: 'desktop',
  fov: 48,
  cameraZ: 7.6,
  sculptureX: 2.35,
  sculptureY: 0.25,
  sculptureZ: -1.6,
  sculptureScale: 1,
  lookAtX: 0.85,
  lookAtY: 0.05,
  lookAtZ: -2.1,
  parallaxScale: 1,
};

export function getResponsiveSceneLayout(width: number, height: number): ResponsiveSceneLayout {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return DESKTOP_LAYOUT;
  }

  const aspect = width / height;

  if (width < 640 || aspect < 0.85) {
    return MOBILE_LAYOUT;
  }

  if (width < 960) {
    return TABLET_LAYOUT;
  }

  return DESKTOP_LAYOUT;
}

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  const clamped = Math.max(-1, Math.min(1, value));
  return clamped === 0 ? 0 : clamped;
}

export function normalizePointer(
  clientX: number,
  clientY: number,
  width: number,
  height: number,
): NormalizedPointer {
  if (width <= 0 || height <= 0) {
    return { x: 0, y: 0 };
  }

  const nx = (clientX / width) * 2 - 1;
  const ny = -((clientY / height) * 2 - 1);

  return {
    x: clampUnit(nx),
    y: clampUnit(ny),
  };
}

export function computeGridWaveHeight(x: number, z: number, elapsed: number): number {
  return (
    Math.sin(x * 0.42 + elapsed * 0.65) * 0.22 +
    Math.cos(z * 0.36 - elapsed * 0.5) * 0.18
  );
}
