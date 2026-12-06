import * as THREE from 'three';
import type { ScenePalette } from '../../domain/sceneTheme';

export interface SculptureAssembly {
  readonly group: THREE.Group;
  readonly outerWireMesh: THREE.Mesh;
  readonly innerCoreMesh: THREE.Mesh;
  readonly ringPrimary: THREE.Mesh;
  readonly ringSecondary: THREE.Mesh;
  readonly ringMeridian: THREE.Mesh;
  readonly materials: {
    readonly wire: THREE.MeshBasicMaterial;
    readonly coreFill: THREE.MeshBasicMaterial;
    readonly ringPrimary: THREE.MeshBasicMaterial;
    readonly ringSecondary: THREE.MeshBasicMaterial;
  };
  readonly geometries: readonly THREE.BufferGeometry[];
}

export interface HorizonGridAssembly {
  readonly mesh: THREE.Mesh;
  readonly baseCoords: Float32Array;
  readonly material: THREE.MeshBasicMaterial;
  readonly geometry: THREE.BufferGeometry;
}

export interface NodeFieldAssembly {
  readonly points: THREE.Points;
  readonly material: THREE.PointsMaterial;
  readonly geometry: THREE.BufferGeometry;
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

export function createSculptureAssembly(palette: ScenePalette): SculptureAssembly {
  const group = new THREE.Group();
  group.name = 'SculptureGroup';
  group.position.set(2.35, 0.25, -1.6);

  const wireGeometry = new THREE.IcosahedronGeometry(1.65, 1);
  const wire = new THREE.MeshBasicMaterial({
    color: palette.primaryHex,
    wireframe: true,
    transparent: true,
    opacity: palette.wireOpacity,
  });
  const outerWireMesh = new THREE.Mesh(wireGeometry, wire);
  outerWireMesh.name = 'GeodesicWire';

  const coreGeometry = new THREE.OctahedronGeometry(0.72, 0);
  const coreFill = new THREE.MeshBasicMaterial({
    color: palette.coreFillHex,
    transparent: true,
    opacity: palette.coreFillOpacity,
  });
  const innerCoreMesh = new THREE.Mesh(coreGeometry, coreFill);
  innerCoreMesh.name = 'OpticalCore';

  const ringPrimaryGeometry = new THREE.TorusGeometry(2.35, 0.014, 12, 96);
  const ringPrimaryMaterial = new THREE.MeshBasicMaterial({
    color: palette.primaryHex,
    transparent: true,
    opacity: palette.ringOpacity,
  });
  const ringPrimary = new THREE.Mesh(ringPrimaryGeometry, ringPrimaryMaterial);
  ringPrimary.name = 'RingPrimary';
  ringPrimary.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);

  const ringSecondaryGeometry = new THREE.TorusGeometry(2.92, 0.011, 10, 96);
  const ringSecondaryMaterial = new THREE.MeshBasicMaterial({
    color: palette.secondaryHex,
    transparent: true,
    opacity: palette.ringOpacity * 0.72,
  });
  const ringSecondary = new THREE.Mesh(ringSecondaryGeometry, ringSecondaryMaterial);
  ringSecondary.name = 'RingSecondary';
  ringSecondary.rotation.set(-Math.PI * 0.28, Math.PI * 0.24, 0);

  const ringMeridianGeometry = new THREE.TorusGeometry(1.98, 0.009, 10, 84);
  const ringMeridian = new THREE.Mesh(ringMeridianGeometry, ringSecondaryMaterial);
  ringMeridian.name = 'RingMeridian';
  ringMeridian.rotation.set(Math.PI * 0.5, -Math.PI * 0.2, 0);

  group.add(outerWireMesh, innerCoreMesh, ringPrimary, ringSecondary, ringMeridian);

  return {
    group,
    outerWireMesh,
    innerCoreMesh,
    ringPrimary,
    ringSecondary,
    ringMeridian,
    materials: {
      wire,
      coreFill,
      ringPrimary: ringPrimaryMaterial,
      ringSecondary: ringSecondaryMaterial,
    },
    geometries: [
      wireGeometry,
      coreGeometry,
      ringPrimaryGeometry,
      ringSecondaryGeometry,
      ringMeridianGeometry,
    ],
  };
}

export function createHorizonGrid(palette: ScenePalette): HorizonGridAssembly {
  const geometry = new THREE.PlaneGeometry(34, 22, 38, 26);
  const posAttr = geometry.attributes.position as THREE.BufferAttribute;
  const baseCoords = new Float32Array(posAttr.count * 2);

  for (let i = 0; i < posAttr.count; i += 1) {
    baseCoords[i * 2] = posAttr.getX(i);
    baseCoords[i * 2 + 1] = posAttr.getY(i);
  }

  const material = new THREE.MeshBasicMaterial({
    color: palette.gridHex,
    wireframe: true,
    transparent: true,
    opacity: palette.gridOpacity,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI * 0.48;
  mesh.position.set(0, -3.45, -5.5);

  return { mesh, baseCoords, material, geometry };
}

export function createSpatialNodeField(
  palette: ScenePalette,
  count: number = 140,
  seed: number = 4726,
): NodeFieldAssembly {
  const random = createSeededRandom(seed);
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i += 1) {
    const offset = i * 3;
    positions[offset] = (random() - 0.5) * 24;
    positions[offset + 1] = (random() - 0.42) * 13;
    positions[offset + 2] = -2 - random() * 14;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: palette.nodeHex,
    size: 0.055,
    transparent: true,
    opacity: palette.nodeOpacity,
    sizeAttenuation: true,
    depthWrite: false,
  });

  const points = new THREE.Points(geometry, material);
  points.name = 'SpatialNodes';

  return { points, material, geometry };
}
