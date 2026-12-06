import * as THREE from 'three';
import {
  computeGridWaveHeight,
  DEFAULT_CHOREOGRAPHY_TARGET,
  getResponsiveSceneLayout,
  type NormalizedPointer,
  type ResponsiveSceneLayout,
  type SceneChoreographyTarget,
} from '../../domain/sceneTheme';
import type { FuturisticSceneRig } from './sceneGeometry';
import { createDampedMotionState } from './sceneMotionState';

export interface SceneAnimationController {
  readonly mixer: THREE.AnimationMixer;
  readonly clips: readonly THREE.AnimationClip[];
  update(
    delta: number,
    elapsed: number,
    pointer: NormalizedPointer,
    layout?: ResponsiveSceneLayout,
    choreography?: SceneChoreographyTarget,
  ): void;
  dispose(): void;
}

const DEFAULT_LAYOUT = getResponsiveSceneLayout(1440, 900);

function buildQuaternionSpinValues(axis: THREE.Vector3, direction: 1 | -1): number[] {
  const values: number[] = [];
  const q = new THREE.Quaternion();

  for (let step = 0; step <= 4; step += 1) {
    const angle = (step * Math.PI * 0.5) * direction;
    q.setFromAxisAngle(axis, angle);
    values.push(q.x, q.y, q.z, q.w);
  }

  return values;
}

export function createSculptureClips(): readonly THREE.AnimationClip[] {
  const spinTimes = [0, 7, 14, 21, 28];
  const wireSpinTrack = new THREE.QuaternionKeyframeTrack(
    'GeodesicWire.quaternion',
    spinTimes,
    buildQuaternionSpinValues(new THREE.Vector3(0.28, 1, 0.14).normalize(), 1),
  );

  const coreSpinTrack = new THREE.QuaternionKeyframeTrack(
    'OpticalCore.quaternion',
    [0, 4.5, 9, 13.5, 18],
    buildQuaternionSpinValues(new THREE.Vector3(-0.35, 1, 0.25).normalize(), -1),
  );

  const floatTrack = new THREE.NumberKeyframeTrack('.position[y]', [0, 3.5, 7], [0, 0.22, 0]);
  floatTrack.setInterpolation(THREE.InterpolateSmooth);

  const ringOrbitTrack = new THREE.NumberKeyframeTrack(
    'RingPrimary.rotation[z]',
    [0, 24],
    [0, Math.PI * 2],
  );

  const ringCounterTrack = new THREE.NumberKeyframeTrack(
    'RingSecondary.rotation[z]',
    [0, 32],
    [0, -Math.PI * 2],
  );

  const meridianTrack = new THREE.NumberKeyframeTrack(
    'RingMeridian.rotation[y]',
    [0, 20],
    [0, Math.PI * 2],
  );

  return [
    new THREE.AnimationClip('geodesic-spin', 28, [wireSpinTrack]),
    new THREE.AnimationClip('core-counter-spin', 18, [coreSpinTrack]),
    new THREE.AnimationClip('sculpture-float', 7, [floatTrack]),
    new THREE.AnimationClip('rings-gyro', -1, [ringOrbitTrack, ringCounterTrack, meridianTrack]),
  ];
}

export function createSceneAnimation(
  rig: FuturisticSceneRig,
  camera: THREE.PerspectiveCamera,
): SceneAnimationController {
  const mixer = new THREE.AnimationMixer(rig.sculptureGroup);
  const clips = createSculptureClips();

  for (const clip of clips) {
    mixer.clipAction(clip).play();
  }

  const horizonPosition = rig.horizonGrid.geometry.attributes.position as THREE.BufferAttribute;
  const baseCoords = rig.horizonBaseCoords;
  const motionState = createDampedMotionState();

  function updateHorizonWave(elapsed: number): void {
    const vertexCount = horizonPosition.count;
    for (let i = 0; i < vertexCount; i += 1) {
      const x = baseCoords[i * 2] ?? 0;
      const y = baseCoords[i * 2 + 1] ?? 0;
      horizonPosition.setZ(i, computeGridWaveHeight(x, y, elapsed));
    }
    horizonPosition.needsUpdate = true;
  }

  function update(
    delta: number,
    elapsed: number,
    pointer: NormalizedPointer,
    layout: ResponsiveSceneLayout = DEFAULT_LAYOUT,
    choreography: SceneChoreographyTarget = DEFAULT_CHOREOGRAPHY_TARGET,
  ): void {
    mixer.update(delta);

    const motion = motionState.step(delta, pointer, choreography);
    const scale = layout.parallaxScale;

    rig.sculptureGroup.position.x = layout.sculptureX + motion.offsetX * scale;
    rig.sculptureGroup.position.y += layout.sculptureY + motion.offsetY * scale;
    rig.sculptureGroup.rotation.y = motion.rotationY * scale;
    updateHorizonWave(elapsed);

    rig.nodeField.rotation.y = elapsed * 0.018;
    rig.nodeField.rotation.x = Math.sin(elapsed * 0.08) * 0.035;

    camera.position.x = motion.pointerX * 0.55 * scale;
    camera.position.y = 0.45 + (motion.pointerY * 0.35 + motion.camY) * scale;
    camera.position.z = layout.cameraZ + motion.camZ * scale;
    camera.lookAt(layout.lookAtX, layout.lookAtY, layout.lookAtZ);
  }

  function dispose(): void {
    mixer.stopAllAction();
    mixer.uncacheRoot(rig.sculptureGroup);
  }

  return { mixer, clips, update, dispose };
}
