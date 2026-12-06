import type * as THREE from 'three';
import {
  getResponsiveSceneLayout,
  normalizeScrollProgress,
  type ResponsiveSceneLayout,
} from '../../domain/sceneTheme';
import type { FuturisticSceneRig } from './sceneGeometry';

export interface ViewportSize {
  readonly width: number;
  readonly height: number;
}

export function readDocumentScrollProgress(): number {
  const docElement = document.documentElement;
  const maxScroll = Math.max(docElement.scrollHeight - window.innerHeight, 0);
  return normalizeScrollProgress(window.scrollY, maxScroll);
}

export function resolveViewportSize(container: HTMLElement): ViewportSize {
  return {
    width: Math.max(container.clientWidth || window.innerWidth, 1),
    height: Math.max(container.clientHeight || window.innerHeight, 1),
  };
}

export function applyResponsiveSceneLayout(
  camera: THREE.PerspectiveCamera,
  rig: FuturisticSceneRig,
  layout: ResponsiveSceneLayout,
): void {
  camera.fov = layout.fov;
  camera.position.z = layout.cameraZ;
  camera.updateProjectionMatrix();

  rig.sculptureGroup.position.x = layout.sculptureX;
  rig.sculptureGroup.position.y = layout.sculptureY;
  rig.sculptureGroup.position.z = layout.sculptureZ;
  rig.sculptureGroup.scale.setScalar(layout.sculptureScale);
}

export function syncRendererViewport(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  rig: FuturisticSceneRig,
  container: HTMLElement,
  maxPixelRatio: number,
): ResponsiveSceneLayout {
  const { width, height } = resolveViewportSize(container);
  const layout = getResponsiveSceneLayout(width, height);

  camera.aspect = width / height;
  applyResponsiveSceneLayout(camera, rig, layout);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
  renderer.setSize(width, height);

  return layout;
}

export interface SceneWindowHandlers {
  readonly onResize: () => void;
  readonly onPointerMove: (event: PointerEvent) => void;
  readonly onScroll: () => void;
}

export function bindSceneWindowEvents(handlers: SceneWindowHandlers): () => void {
  window.addEventListener('resize', handlers.onResize, { passive: true });
  window.addEventListener('orientationchange', handlers.onResize, { passive: true });
  window.addEventListener('pointermove', handlers.onPointerMove, { passive: true });
  window.addEventListener('scroll', handlers.onScroll, { passive: true });

  return () => {
    window.removeEventListener('resize', handlers.onResize);
    window.removeEventListener('orientationchange', handlers.onResize);
    window.removeEventListener('pointermove', handlers.onPointerMove);
    window.removeEventListener('scroll', handlers.onScroll);
  };
}
