import * as THREE from 'three';

export interface GutouFangParams {
  width?: number;
  height?: number;
  length?: number;
  mortiseWidth?: number;
  mortiseHeight?: number;
}

export interface ColumnTopParams {
  radius?: number;
  height?: number;
  tenonWidth?: number;
  tenonHeight?: number;
}

export function createGutouFangGeo(params: GutouFangParams = {}): THREE.BufferGeometry {
  const {
    width = 45,
    height = 50,
    length = 120,
    mortiseWidth = 42,
    mortiseHeight = 32,
  } = params;

  const hw = width / 2;
  const hh = height / 2;
  const hl = length / 2;
  const mortiseDepth = hw * 0.8;

  const positions: number[] = [];
  const indices: number[] = [];

  const addVertex = (x: number, y: number, z: number) => {
    positions.push(x, y, z);
    return positions.length / 3 - 1;
  };

  const addFace = (a: number, b: number, c: number) => {
    indices.push(a, b, c);
  };

  const addQuad = (a: number, b: number, c: number, d: number) => {
    addFace(a, b, c);
    addFace(a, c, d);
  };

  const v000 = addVertex(-hw, -hh, -hl);
  const v100 = addVertex(hw, -hh, -hl);
  const v110 = addVertex(hw, hh, -hl);
  const v010 = addVertex(-hw, hh, -hl);

  const v001 = addVertex(-hw, -hh, hl);
  const v101 = addVertex(hw, -hh, hl);
  const v111 = addVertex(hw, hh, hl);
  const v011 = addVertex(-hw, hh, hl);

  const mortiseYTop = mortiseHeight / 2;
  const mortiseYBottom = -mortiseHeight / 2;
  const mortiseXOuter = hw;
  const mortiseXInner = hw - mortiseDepth;

  const vm00 = addVertex(mortiseXInner, mortiseYBottom, -mortiseWidth / 2);
  const vm10 = addVertex(mortiseXOuter, mortiseYBottom, -mortiseWidth / 2);
  const vm11 = addVertex(mortiseXOuter, mortiseYTop, -mortiseWidth / 2);
  const vm01 = addVertex(mortiseXInner, mortiseYTop, -mortiseWidth / 2);

  const vm02 = addVertex(mortiseXInner, mortiseYBottom, mortiseWidth / 2);
  const vm12 = addVertex(mortiseXOuter, mortiseYBottom, mortiseWidth / 2);
  const vm13 = addVertex(mortiseXOuter, mortiseYTop, mortiseWidth / 2);
  const vm03 = addVertex(mortiseXInner, mortiseYTop, mortiseWidth / 2);

  addQuad(v000, v100, v110, v010);
  addQuad(v011, v111, v101, v001);

  addQuad(v000, v001, v011, v010);
  addQuad(v100, vm10, vm11, v110);
  addQuad(vm12, v101, v111, vm13);

  addQuad(v000, v100, vm10, vm00);
  addQuad(vm00, vm10, vm11, vm01);
  addQuad(vm01, vm11, v110, v010);

  addQuad(vm02, vm12, v101, v001);
  addQuad(vm03, vm13, vm12, vm02);
  addQuad(v011, v111, vm13, vm03);

  addQuad(vm00, vm02, vm03, vm01);

  addQuad(v100, v101, vm12, vm10);
  addQuad(v110, vm11, vm13, v111);

  addQuad(v001, v000, vm00, vm02);
  addQuad(v010, v011, vm03, vm01);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

export function createColumnTopGeo(params: ColumnTopParams = {}): THREE.BufferGeometry {
  const {
    radius = 30,
    height = 120,
    tenonWidth = 40,
    tenonHeight = 30,
  } = params;

  const columnGeo = new THREE.CylinderGeometry(radius, radius, height, 32, 1, false);
  columnGeo.translate(0, height / 2, 0);

  const tenonGeo = new THREE.BoxGeometry(tenonWidth, tenonHeight, tenonWidth * 0.6);
  tenonGeo.translate(0, height + tenonHeight / 2, 0);

  const merged = mergeGeometries([columnGeo, tenonGeo]);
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
