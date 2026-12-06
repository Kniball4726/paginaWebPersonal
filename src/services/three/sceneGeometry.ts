import * as THREE from 'three';
import type { ScenePalette } from '../../domain/sceneTheme';
import {
  createHorizonGrid,
  createSculptureAssembly,
  createSpatialNodeField,
} from './sceneElements';

export interface FuturisticSceneRig {
  readonly root: THREE.Group;
  readonly sculptureGroup: THREE.Group;
  readonly outerWireMesh: THREE.Mesh;
  readonly innerCoreMesh: THREE.Mesh;
  readonly ringPrimary: THREE.Mesh;
  readonly ringSecondary: THREE.Mesh;
  readonly ringMeridian: THREE.Mesh;
  readonly horizonGrid: THREE.Mesh;
  readonly horizonBaseCoords: Float32Array;
  readonly nodeField: THREE.Points;
  readonly materials: {
    readonly wire: THREE.MeshBasicMaterial;
    readonly coreFill: THREE.MeshBasicMaterial;
    readonly ringPrimary: THREE.MeshBasicMaterial;
    readonly ringSecondary: THREE.MeshBasicMaterial;
    readonly grid: THREE.MeshBasicMaterial;
    readonly nodes: THREE.PointsMaterial;
  };
  readonly geometries: readonly THREE.BufferGeometry[];
}

export function buildFuturisticRig(palette: ScenePalette): FuturisticSceneRig {
  const root = new THREE.Group();
  const sculpture = createSculptureAssembly(palette);
  const horizon = createHorizonGrid(palette);
  const nodes = createSpatialNodeField(palette);

  root.add(sculpture.group, horizon.mesh, nodes.points);

  return {
    root,
    sculptureGroup: sculpture.group,
    outerWireMesh: sculpture.outerWireMesh,
    innerCoreMesh: sculpture.innerCoreMesh,
    ringPrimary: sculpture.ringPrimary,
    ringSecondary: sculpture.ringSecondary,
    ringMeridian: sculpture.ringMeridian,
    horizonGrid: horizon.mesh,
    horizonBaseCoords: horizon.baseCoords,
    nodeField: nodes.points,
    materials: {
      wire: sculpture.materials.wire,
      coreFill: sculpture.materials.coreFill,
      ringPrimary: sculpture.materials.ringPrimary,
      ringSecondary: sculpture.materials.ringSecondary,
      grid: horizon.material,
      nodes: nodes.material,
    },
    geometries: [...sculpture.geometries, horizon.geometry, nodes.geometry],
  };
}

export function applyPaletteToRig(
  rig: FuturisticSceneRig,
  scene: THREE.Scene,
  palette: ScenePalette,
): void {
  scene.fog = new THREE.FogExp2(palette.fogHex, palette.fogDensity);

  rig.materials.wire.color.setHex(palette.primaryHex);
  rig.materials.wire.opacity = palette.wireOpacity;

  rig.materials.coreFill.color.setHex(palette.coreFillHex);
  rig.materials.coreFill.opacity = palette.coreFillOpacity;

  rig.materials.ringPrimary.color.setHex(palette.primaryHex);
  rig.materials.ringPrimary.opacity = palette.ringOpacity;

  rig.materials.ringSecondary.color.setHex(palette.secondaryHex);
  rig.materials.ringSecondary.opacity = palette.ringOpacity * 0.72;

  rig.materials.grid.color.setHex(palette.gridHex);
  rig.materials.grid.opacity = palette.gridOpacity;

  rig.materials.nodes.color.setHex(palette.nodeHex);
  rig.materials.nodes.opacity = palette.nodeOpacity;
}

export function disposeFuturisticRig(rig: FuturisticSceneRig): void {
  for (const geometry of rig.geometries) {
    geometry.dispose();
  }

  Object.values(rig.materials).forEach((material) => {
    material.dispose();
  });
}
