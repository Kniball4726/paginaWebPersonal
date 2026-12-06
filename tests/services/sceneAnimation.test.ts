import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  getResponsiveSceneLayout,
  getScenePalette,
  resolveChoreographyTarget,
} from '../../src/domain/sceneTheme';
import { createSceneAnimation, createSculptureClips } from '../../src/services/three/sceneAnimation';
import {
  applyPaletteToRig,
  buildFuturisticRig,
  disposeFuturisticRig,
} from '../../src/services/three/sceneGeometry';
import { applyResponsiveSceneLayout } from '../../src/services/three/viewportSizing';

describe('services/three', () => {
  it('genera AnimationClips válidos para el núcleo geodésico y anillos orbitales', () => {
    const clips = createSculptureClips();

    expect(clips.length).toBeGreaterThanOrEqual(4);
    for (const clip of clips) {
      expect(clip.validate()).toBe(true);
      expect(clip.duration).toBeGreaterThan(0);
    }
  });

  it('construye la escena 3D, actualiza paletas dark/light, avanza animación y libera recursos', () => {
    const darkPalette = getScenePalette('dark');
    const lightPalette = getScenePalette('light');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 60);
    const rig = buildFuturisticRig(darkPalette);

    applyPaletteToRig(rig, scene, darkPalette);
    expect(rig.materials.wire.color.getHex()).toBe(darkPalette.primaryHex);

    applyPaletteToRig(rig, scene, lightPalette);
    expect(rig.materials.wire.color.getHex()).toBe(lightPalette.primaryHex);

    const animation = createSceneAnimation(rig, camera);
    const mobileLayout = getResponsiveSceneLayout(375, 812);
    applyResponsiveSceneLayout(camera, rig, mobileLayout);

    expect(rig.sculptureGroup.position.x).toBe(0);
    expect(camera.fov).toBe(mobileLayout.fov);

    const desktopLayout = getResponsiveSceneLayout(1440, 900);
    applyResponsiveSceneLayout(camera, rig, desktopLayout);
    animation.update(0.016, 1.25, { x: 0.5, y: -0.25 }, desktopLayout);

    expect(camera.position.x).toBeGreaterThan(0);

    const contactChoreography = resolveChoreographyTarget('contacto', 0.85);
    animation.update(0.05, 1.3, { x: 0, y: 0 }, desktopLayout, contactChoreography);

    expect(rig.sculptureGroup.position.x).toBeLessThan(desktopLayout.sculptureX);
    expect(rig.sculptureGroup.rotation.y).toBeGreaterThan(0);

    // En modo estático (delta === 0 / reduced motion) regresa al encuadre base sin deriva
    animation.update(0, 0, { x: 0, y: 0 }, desktopLayout, contactChoreography);
    expect(rig.sculptureGroup.position.x).toBe(desktopLayout.sculptureX);
    expect(rig.sculptureGroup.rotation.y).toBe(0);

    animation.dispose();
    disposeFuturisticRig(rig);
  });
});
