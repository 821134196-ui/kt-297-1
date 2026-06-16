import * as THREE from 'three';

export interface DouParams {
  width?: number;
  depth?: number;
  height?: number;
  mortiseWidth?: number;
  mortiseDepth?: number;
}

export interface GongParams {
  length?: number;
  width?: number;
  height?: number;
  tenonWidth?: number;
  tenonHeight?: number;
}

export function createDouGeo(params: DouParams = {}): THREE.BufferGeometry {
  const {
    width = 80,
    depth = 80,
    height = 40,
    mortiseWidth = 30,
    mortiseDepth = 30,
  } = params;

  const bottomScale = 0.85;
  const bottomWidth = width * bottomScale;
  const bottomDepth = depth * bottomScale;

  const shape = new THREE.Shape();
  shape.moveTo(-bottomWidth / 2, 0);
  shape.lineTo(-width / 2, height);
  shape.lineTo(width / 2, height);
  shape.lineTo(bottomWidth / 2, 0);
  shape.closePath();

  const extrudeSettings = {
    depth: depth,
    bevelEnabled: false,
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geometry.translate(0, 0, -depth / 2);
  geometry.rotateX(0);

  const mortiseHeightVal = height * 0.4;
  const mortiseGeo = new THREE.BoxGeometry(mortiseWidth, mortiseHeightVal, mortiseDepth);
  mortiseGeo.translate(0, height - mortiseHeightVal / 2, 0);

  const merged = mergeGeometriesWithSubtraction(geometry, mortiseGeo);
  return merged;
}

export function createGongGeo(params: GongParams = {}): THREE.BufferGeometry {
  const {
    length = 160,
    width = 30,
    height = 35,
    tenonWidth = 28,
    tenonHeight = 15,
  } = params;

  const curveHeight = height * 0.3;
  const endWidth = width * 0.9;

  const shape = new THREE.Shape();
  const segments = 20;
  const halfLen = length / 2;

  shape.moveTo(-halfLen, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = -halfLen + t * length;
    const y = Math.sin(t * Math.PI) * curveHeight;
    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }

  for (let i = segments; i >= 0; i--) {
    const t = i / segments;
    const x = -halfLen + t * length;
    const y = height + Math.sin(t * Math.PI) * curveHeight * 0.3;
    shape.lineTo(x, y);
  }

  shape.closePath();

  const extrudeSettings = {
    depth: width,
    bevelEnabled: false,
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geometry.translate(0, 0, -width / 2);

  const tenonGeo = new THREE.BoxGeometry(tenonWidth, tenonHeight, width * 0.9);
  tenonGeo.translate(0, -tenonHeight / 2 + curveHeight * 0.5, 0);

  const merged = mergeGeometries([geometry, tenonGeo]);
  return merged;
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

function mergeGeometriesWithSubtraction(
  baseGeo: THREE.BufferGeometry,
  subtractGeo: THREE.BufferGeometry
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  let indexOffset = 0;

  const basePos = baseGeo.getAttribute('position') as THREE.BufferAttribute;
  const baseNorm = baseGeo.getAttribute('normal') as THREE.BufferAttribute;
  const baseIndex = baseGeo.getIndex();

  for (let i = 0; i < basePos.count; i++) {
    positions.push(basePos.getX(i), basePos.getY(i), basePos.getZ(i));
    if (baseNorm) {
      normals.push(baseNorm.getX(i), baseNorm.getY(i), baseNorm.getZ(i));
    }
  }

  if (baseIndex) {
    for (let i = 0; i < baseIndex.count; i++) {
      indices.push(baseIndex.getX(i) + indexOffset);
    }
  } else {
    for (let i = 0; i < basePos.count; i++) {
      indices.push(i + indexOffset);
    }
  }

  indexOffset += basePos.count;

  const subPos = subtractGeo.getAttribute('position') as THREE.BufferAttribute;
  const subNorm = subtractGeo.getAttribute('normal') as THREE.BufferAttribute;
  const subIndex = subtractGeo.getIndex();

  for (let i = 0; i < subPos.count; i++) {
    positions.push(subPos.getX(i), subPos.getY(i), subPos.getZ(i));
    if (subNorm) {
      normals.push(-subNorm.getX(i), -subNorm.getY(i), -subNorm.getZ(i));
    }
  }

  if (subIndex) {
    for (let i = 0; i < subIndex.count; i += 3) {
      const a = subIndex.getX(i) + indexOffset;
      const b = subIndex.getX(i + 1) + indexOffset;
      const c = subIndex.getX(i + 2) + indexOffset;
      indices.push(a, c, b);
    }
  } else {
    for (let i = 0; i < subPos.count; i += 3) {
      const a = i + indexOffset;
      const b = i + 1 + indexOffset;
      const c = i + 2 + indexOffset;
      indices.push(a, c, b);
    }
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
