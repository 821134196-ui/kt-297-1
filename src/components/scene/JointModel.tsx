import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import type { JointPart } from '../../types/joint';
import { getGeometry } from '../../utils/geometry';
import { createWoodMaterial } from '../../utils/woodMaterial';

interface JointModelProps {
  part: JointPart;
  isSelected?: boolean;
  isHighlighted?: boolean;
  isDragging?: boolean;
  onClick?: (part: JointPart) => void;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export default function JointModel({
  part,
  isSelected = false,
  isHighlighted = false,
  isDragging = false,
  onClick,
  position,
  rotation,
}: JointModelProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    return getGeometry(part.geometry.type, part.geometry.params);
  }, [part.geometry.type, part.geometry.params]);

  const material = useMemo(() => {
    const baseMaterial = createWoodMaterial(part.material);
    const materialClone = baseMaterial.clone();

    if (isSelected) {
      materialClone.color = new THREE.Color('#FFD700');
      materialClone.emissive = new THREE.Color('#FFD700');
      materialClone.emissiveIntensity = 0.3;
    } else if (isHighlighted) {
      materialClone.color = new THREE.Color('#FFA500');
      materialClone.emissive = new THREE.Color('#FFA500');
      materialClone.emissiveIntensity = 0.2;
    } else {
      materialClone.emissiveIntensity = 0;
    }

    return materialClone;
  }, [part.material, isSelected, isHighlighted]);

  const finalPosition = position || part.assembledPosition;
  const finalRotation = rotation || part.assembledRotation;

  const handleClick = (e: any) => {
    e.stopPropagation();
    if (onClick) {
      onClick(part);
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={finalPosition}
      rotation={finalRotation}
      geometry={geometry}
      material={material}
      castShadow
      receiveShadow
      onClick={handleClick}
    />
  );
}
