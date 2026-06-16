import * as THREE from 'three';

export function createColumnGeo(radius: number = 30, height: number = 200): THREE.BufferGeometry {
  const geometry = new THREE.CylinderGeometry(radius, radius, height, 32, 1, false);
  geometry.translate(0, height / 2, 0);
  return geometry;
}

export function createBeamGeo(width: number = 50, height: number = 40, depth: number = 180): THREE.BufferGeometry {
  const geometry = new THREE.BoxGeometry(width, height, depth);
  geometry.translate(0, 0, 0);
  return geometry;
}

export function createBaseGeo(width: number = 120, height: number = 30, depth: number = 120): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const topInset = width * 0.1;
  const bottomInset = 0;

  shape.moveTo(-width / 2 + bottomInset, 0);
  shape.lineTo(-width / 2 + topInset, height);
  shape.lineTo(width / 2 - topInset, height);
  shape.lineTo(width / 2 - bottomInset, 0);
  shape.closePath();

  const extrudeSettings = {
    depth: depth,
    bevelEnabled: false,
  };

  const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geometry.translate(0, 0, -depth / 2);
  geometry.rotateX(0);
  return geometry;
}
