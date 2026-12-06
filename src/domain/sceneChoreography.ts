export interface SceneChoreographyTarget {
  readonly sculptureOffsetX: number;
  readonly sculptureOffsetY: number;
  readonly cameraOffsetY: number;
  readonly cameraOffsetZ: number;
  readonly rotationY: number;
}

export const DEFAULT_CHOREOGRAPHY_TARGET: SceneChoreographyTarget = {
  sculptureOffsetX: 0,
  sculptureOffsetY: 0,
  cameraOffsetY: 0,
  cameraOffsetZ: 0,
  rotationY: 0,
};

const SECTION_POSES: Readonly<Record<string, SceneChoreographyTarget>> = {
  inicio: DEFAULT_CHOREOGRAPHY_TARGET,
  servicios: {
    sculptureOffsetX: -1.15,
    sculptureOffsetY: 0.22,
    cameraOffsetY: 0.14,
    cameraOffsetZ: 0.42,
    rotationY: 0.28,
  },
  proyectos: {
    sculptureOffsetX: -1.65,
    sculptureOffsetY: 0.08,
    cameraOffsetY: 0.04,
    cameraOffsetZ: 0.12,
    rotationY: 0.42,
  },
  proceso: {
    sculptureOffsetX: -2.15,
    sculptureOffsetY: -0.08,
    cameraOffsetY: -0.06,
    cameraOffsetZ: -0.22,
    rotationY: 0.58,
  },
  contacto: {
    sculptureOffsetX: -3.15,
    sculptureOffsetY: 0.12,
    cameraOffsetY: 0.08,
    cameraOffsetZ: 0.2,
    rotationY: 0.85,
  },
  canales: {
    sculptureOffsetX: -2.8,
    sculptureOffsetY: 0.04,
    cameraOffsetY: -0.04,
    cameraOffsetZ: 0.35,
    rotationY: 0.96,
  },
};

export function normalizeScrollProgress(scrollY: number, maxScroll: number): number {
  if (!Number.isFinite(scrollY) || !Number.isFinite(maxScroll) || maxScroll <= 0) {
    return 0;
  }
  const ratio = scrollY / maxScroll;
  const clamped = Math.max(0, Math.min(1, ratio));
  return clamped === 0 ? 0 : clamped;
}

export function resolveChoreographyTarget(
  activeSection: string | null,
  scrollProgress: number,
): SceneChoreographyTarget {
  const safeProgress = Number.isFinite(scrollProgress)
    ? Math.max(0, Math.min(1, scrollProgress))
    : 0;
  const basePose =
    activeSection && SECTION_POSES[activeSection]
      ? SECTION_POSES[activeSection]
      : DEFAULT_CHOREOGRAPHY_TARGET;

  const driftX = -safeProgress * 0.45;
  const driftY = (safeProgress - 0.5) * -0.16;
  const driftRotation = safeProgress * 0.22;

  return {
    sculptureOffsetX: basePose.sculptureOffsetX + driftX,
    sculptureOffsetY: basePose.sculptureOffsetY,
    cameraOffsetY: basePose.cameraOffsetY + driftY,
    cameraOffsetZ: basePose.cameraOffsetZ,
    rotationY: basePose.rotationY + driftRotation,
  };
}
