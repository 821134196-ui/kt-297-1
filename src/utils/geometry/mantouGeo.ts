import * as THREE from 'three';

export interface MantouTenonParams {
  width?: number;
  height?: number;
  length?: number;
  tenonRadius?: number;
  tenonHeight?: number;
}

export interface ColumnWithMantouParams {
  radius?: number;
  height?: number;
  tenonRadius?: number;
  tenonHeight?: number;
}

export function createMantouTenonGeo(params: MantouTenonParams = {}): THREE.BufferGeometry {
  const {
    width = 50,
    height = 40,
    length = 180,
    tenonRadius = 25,
    tenonHeight = 30,
  } = params;

  const beamGeo = new THREE.BoxGeometry(width, height, length);
  beamGeo.translate(0, 0, -length / 2 + tenonHeight / 2);

  const tenonGeo = new THREE.SphereGeometry(tenonRadius, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2);
  const scaleX = width / (tenonRadius * 2) * 0.9;
  const scaleZ = height / (tenonRadius * 2) * 0.9;
  tenonGeo.scale(scaleX, 1, scaleZ);
  tenonGeo.translate(0, tenonRadius * 0.6, -length / 2 + tenonHeight);

  const mergedGeometry = mergeGeometries([beamGeo, tenonGeo]);
  mergedGeometry.translate(0, 0, length / 2 - tenonHeight / 2);

  return mergedGeometry;
}

export function createColumnWithMantouGeo(params: ColumnWithMantouParams = {}): THREE.BufferGeometry {
  const {
    radius = 30,
    height = 200,
    tenonRadius = 25,
    tenonHeight = 30,
  } = params;

  const columnGeo = new THREE.CylinderGeometry(radius, radius, height, 32, 1, false);
  columnGeo.translate(0, height / 2, 0);

  const mortiseGeo = new THREE.SphereGeometry(tenonRadius * 1.05, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2);
  mortiseGeo.translate(0, height, 0);

  const columnPositions = columnGeo.getAttribute('position') as THREE.BufferAttribute;
  const mortisePositions = mortiseGeo.getAttribute('position') as THREE.BufferAttribute;

  const positions: number[] = [];
  const indices: number[] = [];
  const normals: number[] = [];

  for (let i = 0; i < columnPositions.count; i++) {
    const x = columnPositions.getX(i);
    const y = columnPositions.getY(i);
    const z = columnPositions.getZ(i);
    positions.push(x, y, z);
  }

  const columnIndex = columnGeo.getIndex();
  if (columnIndex) {
    for (let i = 0; i < columnIndex.count; i++) {
      indices.push(columnIndex.getX(i));
    }
  }

  const mortiseStartIdx = positions.length / 3;
  for (let i = 0; i < mortisePositions.count; i++) {
    const x = mortisePositions.getX(i);
    const y = mortisePositions.getY(i);
    const z = mortisePositions.getZ(i);
    positions.push(x, y, z);
  }

  const mortiseIndex = mortiseGeo.getIndex();
  if (mortiseIndex) {
    for (let i = 0; i < mortiseIndex.count; i += 3) {
      const a = mortiseIndex.getX(i) + mortiseStartIdx;
      const b = mortiseIndex.getX(i + 1) + mortiseStartIdx;
      const c = mortiseIndex.getX(i + 2) + mortiseStartIdx;
      indices.push(a, c, b);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

function mergeGeometries(geometries: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  let indexOffset = 0;

  for (const geo of geometries) {
    const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
    const normAttr = geo.getAttribute('normal') as THREE.BufferAttribute;
    const indexAttr = geo.getIndex();

    for (let i = 0; i < posAttr.count; i++) {
      positions.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
      if (normAttr) {
        normals.push(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i));
      }
    }

    if (indexAttr) {
      for (let i = 0; i < indexAttr.count; i++) {
        indices.push(indexAttr.getX(i) + indexOffset);
      }
    } else {
      for (let i = 0; i < posAttr.count; i++) {
        indices.push(i + indexOffset);
      }
    }

    indexOffset += posAttr.count;
  }

  const result = new THREE.BufferGeometry();
  result.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  if (normals.length > 0) {
    result.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  }
  result.setIndex(indices);

  if (normals.length === 0) {
    result.computeVertexNormals();
  }

  return result;
}
