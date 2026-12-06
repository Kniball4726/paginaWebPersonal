import * as THREE from 'three';
import type { NormalizedPointer, SceneChoreographyTarget } from '../../domain/sceneTheme';

export interface DampedMotionSnapshot {
  pointerX: number;
  pointerY: number;
  offsetX: number;
  offsetY: number;
  camY: number;
  camZ: number;
  rotationY: number;
}

export interface DampedMotionState {
  step(
    delta: number,
    pointer: NormalizedPointer,
    choreography: SceneChoreographyTarget,
  ): Readonly<DampedMotionSnapshot>;
}

const POINTER_LAMBDA = 3.2;
const CHOREOGRAPHY_LAMBDA = 2.2;

export function createDampedMotionState(): DampedMotionState {
  const state: DampedMotionSnapshot = {
    pointerX: 0,
    pointerY: 0,
    offsetX: 0,
    offsetY: 0,
    camY: 0,
    camZ: 0,
    rotationY: 0,
  };

  function step(
    delta: number,
    pointer: NormalizedPointer,
    choreography: SceneChoreographyTarget,
  ): Readonly<DampedMotionSnapshot> {
    if (delta === 0) {
      state.pointerX = 0;
      state.pointerY = 0;
      state.offsetX = 0;
      state.offsetY = 0;
      state.camY = 0;
      state.camZ = 0;
      state.rotationY = 0;
      return state;
    }

    state.pointerX = THREE.MathUtils.damp(state.pointerX, pointer.x, POINTER_LAMBDA, delta);
    state.pointerY = THREE.MathUtils.damp(state.pointerY, pointer.y, POINTER_LAMBDA, delta);
    state.offsetX = THREE.MathUtils.damp(
      state.offsetX,
      choreography.sculptureOffsetX,
      CHOREOGRAPHY_LAMBDA,
      delta,
    );
    state.offsetY = THREE.MathUtils.damp(
      state.offsetY,
      choreography.sculptureOffsetY,
      CHOREOGRAPHY_LAMBDA,
      delta,
    );
    state.camY = THREE.MathUtils.damp(
      state.camY,
      choreography.cameraOffsetY,
      CHOREOGRAPHY_LAMBDA,
      delta,
    );
    state.camZ = THREE.MathUtils.damp(
      state.camZ,
      choreography.cameraOffsetZ,
      CHOREOGRAPHY_LAMBDA,
      delta,
    );
    state.rotationY = THREE.MathUtils.damp(
      state.rotationY,
      choreography.rotationY,
      CHOREOGRAPHY_LAMBDA,
      delta,
    );

    return state;
  }

  return { step };
}
