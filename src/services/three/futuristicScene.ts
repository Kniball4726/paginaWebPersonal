import * as THREE from 'three';
import {
  DEFAULT_CHOREOGRAPHY_TARGET,
  getScenePalette,
  normalizePointer,
  resolveChoreographyTarget,
  type NormalizedPointer,
  type SceneChoreographyTarget,
} from '../../domain/sceneTheme';
import type { ThemeMode } from '../../domain/theme';
import { createSceneAnimation } from './sceneAnimation';
import { applyPaletteToRig, buildFuturisticRig, disposeFuturisticRig } from './sceneGeometry';
import {
  bindSceneWindowEvents,
  readDocumentScrollProgress,
  resolveViewportSize,
  syncRendererViewport,
} from './viewportSizing';
import { hasWebGLSupport } from './webglSupport';

export interface FuturisticSceneOptions {
  readonly theme: ThemeMode;
  readonly reducedMotion: boolean;
  readonly activeSection?: string | null;
}

export interface FuturisticSceneController {
  setTheme(theme: ThemeMode): void;
  setReducedMotion(reducedMotion: boolean): void;
  setActiveSection(sectionId: string | null): void;
  dispose(): void;
}

const MAX_PIXEL_RATIO = 2;

function createSceneRenderer(): THREE.WebGLRenderer | null {
  try {
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    return renderer;
  } catch {
    return null;
  }
}

export function mountFuturisticScene(
  container: HTMLElement,
  options: FuturisticSceneOptions,
): FuturisticSceneController | null {
  if (!hasWebGLSupport()) {
    return null;
  }

  const createdRenderer = createSceneRenderer();
  if (!createdRenderer) {
    return null;
  }
  const renderer: THREE.WebGLRenderer = createdRenderer;

  const { width, height } = resolveViewportSize(container);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 60);
  camera.position.set(0, 0.45, 7.6);

  const initialPalette = getScenePalette(options.theme);
  const rig = buildFuturisticRig(initialPalette);
  applyPaletteToRig(rig, scene, initialPalette);
  scene.add(rig.root);

  let currentLayout = syncRendererViewport(renderer, camera, rig, container, MAX_PIXEL_RATIO);
  container.appendChild(renderer.domElement);

  const animation = createSceneAnimation(rig, camera);
  const timer = new THREE.Timer();
  timer.connect(document);

  let pointer: NormalizedPointer = { x: 0, y: 0 };
  let activeSection: string | null = options.activeSection ?? null;
  let scrollProgress = readDocumentScrollProgress();
  let choreographyTarget: SceneChoreographyTarget = resolveChoreographyTarget(
    activeSection,
    scrollProgress,
  );
  let isReducedMotion = options.reducedMotion;
  let isDisposed = false;

  function syncChoreographyTarget(): void {
    choreographyTarget = resolveChoreographyTarget(activeSection, scrollProgress);
  }

  function renderFrame(): void {
    if (isDisposed) {
      return;
    }
    timer.update();
    const delta = Math.min(timer.getDelta(), 0.05);
    animation.update(delta, timer.getElapsed(), pointer, currentLayout, choreographyTarget);
    renderer.render(scene, camera);
  }

  function renderStaticFrame(): void {
    if (isDisposed) {
      return;
    }
    animation.update(0, 0, { x: 0, y: 0 }, currentLayout, DEFAULT_CHOREOGRAPHY_TARGET);
    renderer.render(scene, camera);
  }

  function syncLoopMode(): void {
    if (isReducedMotion) {
      renderer.setAnimationLoop(null);
      renderStaticFrame();
      return;
    }
    renderer.setAnimationLoop(renderFrame);
  }

  function handleResize(): void {
    if (isDisposed) {
      return;
    }
    currentLayout = syncRendererViewport(renderer, camera, rig, container, MAX_PIXEL_RATIO);
    scrollProgress = readDocumentScrollProgress();
    syncChoreographyTarget();
    if (isReducedMotion) {
      renderStaticFrame();
    }
  }

  function handlePointerMove(event: PointerEvent): void {
    if (isReducedMotion || event.pointerType === 'touch') {
      return;
    }
    pointer = normalizePointer(event.clientX, event.clientY, window.innerWidth, window.innerHeight);
  }

  function handleScroll(): void {
    if (isReducedMotion || isDisposed) {
      return;
    }
    scrollProgress = readDocumentScrollProgress();
    syncChoreographyTarget();
  }

  const unbindWindowEvents = bindSceneWindowEvents({
    onResize: handleResize,
    onPointerMove: handlePointerMove,
    onScroll: handleScroll,
  });
  syncLoopMode();

  return {
    setTheme(theme: ThemeMode): void {
      if (isDisposed) {
        return;
      }
      applyPaletteToRig(rig, scene, getScenePalette(theme));
      if (isReducedMotion) {
        renderStaticFrame();
      }
    },
    setReducedMotion(reducedMotion: boolean): void {
      if (isDisposed || isReducedMotion === reducedMotion) {
        return;
      }
      isReducedMotion = reducedMotion;
      syncLoopMode();
    },
    setActiveSection(sectionId: string | null): void {
      if (isDisposed || activeSection === sectionId) {
        return;
      }
      activeSection = sectionId;
      syncChoreographyTarget();
    },
    dispose(): void {
      if (isDisposed) {
        return;
      }
      isDisposed = true;
      renderer.setAnimationLoop(null);
      unbindWindowEvents();
      timer.disconnect();
      timer.dispose();
      animation.dispose();
      disposeFuturisticRig(rig);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
