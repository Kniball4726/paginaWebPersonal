import type { ThemeMode } from './theme';

export {
  DEFAULT_CHOREOGRAPHY_TARGET,
  normalizeScrollProgress,
  resolveChoreographyTarget,
  type SceneChoreographyTarget,
} from './sceneChoreography';
export {
  computeGridWaveHeight,
  getResponsiveSceneLayout,
  normalizePointer,
  type NormalizedPointer,
  type ResponsiveSceneLayout,
  type SceneViewportTier,
} from './sceneLayout';

export interface ScenePalette {
  readonly fogHex: number;
  readonly primaryHex: number;
  readonly secondaryHex: number;
  readonly coreFillHex: number;
  readonly gridHex: number;
  readonly nodeHex: number;
  readonly wireOpacity: number;
  readonly coreFillOpacity: number;
  readonly ringOpacity: number;
  readonly gridOpacity: number;
  readonly nodeOpacity: number;
  readonly fogDensity: number;
}

const DARK_PALETTE: ScenePalette = {
  fogHex: 0x090d14,
  primaryHex: 0x38bdf8,
  secondaryHex: 0x7dd3fc,
  coreFillHex: 0x0c2438,
  gridHex: 0x1e3a5f,
  nodeHex: 0x93c5fd,
  wireOpacity: 0.42,
  coreFillOpacity: 0.24,
  ringOpacity: 0.48,
  gridOpacity: 0.22,
  nodeOpacity: 0.55,
  fogDensity: 0.055,
};

const LIGHT_PALETTE: ScenePalette = {
  fogHex: 0xf3f6fa,
  primaryHex: 0x0369a1,
  secondaryHex: 0x334155,
  coreFillHex: 0xbae6fd,
  gridHex: 0x94a3b8,
  nodeHex: 0x0284c7,
  wireOpacity: 0.34,
  coreFillOpacity: 0.2,
  ringOpacity: 0.38,
  gridOpacity: 0.26,
  nodeOpacity: 0.42,
  fogDensity: 0.048,
};

export function getScenePalette(theme: ThemeMode): ScenePalette {
  return theme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;
}
