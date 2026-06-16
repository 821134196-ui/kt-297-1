import * as THREE from 'three';

export interface DovetailParams {
  width?: number;
  height?: number;
  depth?: number;
  angle?: number;
}

export function createDovetailTenonGeo(params: DovetailParams = {}): THREE.BufferGeometry {
  const {
    width = 100,
    height = 60,
    depth = 80,
    angle = 15,
  } = params;

  const angleRad = (angle * Math.PI) / 180;
  const offset = depth * Math.tan(angleRad);
  const endWidth = width + offset * 2;

  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(-endWidth / 2, depth);
  shape.lineTo(endWidth / 2, depth);
  shape.lineTo(width / 2, 0);
  shape.closePath();

  const extrudeSettings = {
    depth: height,
    bevelEnabled: false,
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, height / 2, 0);
  return geometry;
}

export function createDovetailMortiseGeo(params: DovetailParams = {}): THREE.BufferGeometry {
  const {
    width = 100,
    height = 60,
    depth = 80,
    angle = 15,
  } = params;

  const angleRad = (angle * Math.PI) / 180;
  const offset = depth * Math.tan(angleRad);
  const endWidth = width + offset * 2;
  const blockWidth = endWidth + 40;
  const blockHeight = height + 20;
  const blockDepth = depth + 40;

  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];

  const hw = blockWidth / 2;
  const hh = blockHeight / 2;
  const hd = blockDepth / 2;

  const addFace = (
    ax: number, ay: number, az: number,
    bx: number, by: number, bz: number,
    cx: number, cy: number, cz: number,
    nx: number, ny: number, nz: number
  ) => {
    const idx = positions.length / 3;
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    indices.push(idx, idx + 1, idx + 2);
  };

  const addQuad = (
    ax: number, ay: number, az: number,
    bx: number, by: number, bz: number,
    cx: number, cy: number, cz: number,
    dx: number, dy: number, dz: number,
    nx: number, ny: number, nz: number
  ) => {
    addFace(ax, ay, az, bx, by, bz, cx, cy, cz, nx, ny, nz);
    addFace(ax, ay, az, cx, cy, cz, dx, dy, dz, nx, ny, nz);
  };

  addQuad(-hw, -hh, -hd, hw, -hh, -hd, hw, hh, -hd, -hw, hh, -hd, 0, 0, -1);
  addQuad(-hw, -hh, hd, hw, -hh, hd, hw, hh, hd, -hw, hh, hd, 0, 0, 1);
  addQuad(-hw, -hh, -hd, -hw, -hh, hd, -hw, hh, hd, -hw, hh, -hd, -1, 0, 0);
  addQuad(hw, -hh, -hd, hw, -hh, hd, hw, hh, hd, hw, hh, -hd, 1, 0, 0);
  addQuad(-hw, hh, -hd, hw, hh, -hd, hw, hh, hd, -hw, hh, hd, 0, 1, 0);
  addQuad(-hw, -hh, -hd, -hw, -hh, hd, hw, -hh, hd, hw, -hh, -hd, 0, -1, 0);

  const mortiseZ = -hd + 10;
  const mortiseDepthLen = depth;
  const startY = -height / 2;
  const endY = height / 2;
  const startW = width / 2;
  const endW = endWidth / 2;

  const slotBack = mortiseZ;
  const slotFront = mortiseZ + mortiseDepthLen;

  const topNX = offset / depth;
  const topNZ = width / depth;
  const topLen = Math.sqrt(topNX * topNX + topNZ * topNZ);
  const tnX = topNX / topLen;
  const tnZ = topNZ / topLen;

  addQuad(
    -startW, startY, slotBack,
    startW, startY, slotBack,
    startW, endY, slotBack,
    -startW, endY, slotBack,
    0, 0, 1
  );

  addQuad(
    -startW, endY, slotBack,
    -endW, endY, slotFront,
    endW, endY, slotFront,
    startW, endY, slotBack,
    0, 1, 0
  );

  addQuad(
    -startW, startY, slotBack,
    -endW, startY, slotFront,
    -endW, endY, slotFront,
    -startW, endY, slotBack,
    -tnX, 0, tnZ
  );

  addQuad(
    startW, startY, slotBack,
    endW, startY, slotFront,
    endW, endY, slotFront,
    startW, endY, slotBack,
    tnX, 0, tnZ
  );

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}
