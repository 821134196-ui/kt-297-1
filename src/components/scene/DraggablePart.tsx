import { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import type { JointPart } from '../../types/joint';
import { getGeometry } from '../../utils/geometry';
import { createWoodMaterial } from '../../utils/woodMaterial';
import { useDragAndSnap } from '../../hooks/useDragAndSnap';
import useSceneStore from '../../store/sceneStore';
import useSchemeStore from '../../store/schemeStore';

interface DraggablePartProps {
  part: JointPart;
  initialPosition?: [number, number, number];
  onDragStart?: (part: JointPart) => void;
  onDragEnd?: (part: JointPart, position: [number, number, number], isSnapped: boolean) => void;
  onPositionChange?: (position: [number, number, number]) => void;
  isInstalled?: boolean;
}

export default function DraggablePart({
  part,
  initialPosition,
  onDragStart,
  onDragEnd,
  onPositionChange,
  isInstalled = false,
}: DraggablePartProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const getCurrentScheme = useSchemeStore((state) => state.getCurrentScheme);
  const isManualMode = useSceneStore((state) => state.isManualMode);
  const selectedPartId = useSceneStore((state) => state.selectedPartId);
  const setSelectedPartId = useSceneStore((state) => state.setSelectedPartId);
  const addInstalledPart = useSceneStore((state) => state.addInstalledPart);
  
  const currentScheme = getCurrentScheme();
  const validationRule = currentScheme?.validationRule;
  
  const startPosition = initialPosition || part.assembledPosition;
  
  const { position, isDragging, isSnapped, handlePointerDown } = useDragAndSnap({
    part,
    initialPosition: startPosition,
    onDragStart,
    onDragEnd: (dragPart, pos, snapped) => {
      if (snapped) {
        addInstalledPart(part.id);
      }
      if (onDragEnd) {
        onDragEnd(dragPart, pos, snapped);
      }
    },
    onPositionChange,
    isInstalled,
    validationRule,
  });

  const geometry = useMemo(() => {
    return getGeometry(part.geometry.type, part.geometry.params);
  }, [part.geometry.type, part.geometry.params]);

  const material = useMemo(() => {
    const baseMaterial = createWoodMaterial(part.material);
    const materialClone = baseMaterial.clone();

    if (isDragging) {
      materialClone.transparent = true;
      materialClone.opacity = 0.6;
    } else if (isSnapped || isInstalled) {
      materialClone.transparent = false;
      materialClone.opacity = 1;
    }

    if (selectedPartId === part.id) {
      materialClone.color = new THREE.Color('#FFD700');
      materialClone.emissive = new THREE.Color('#FFD700');
      materialClone.emissiveIntensity = 0.3;
    }

    return materialClone;
  }, [part.material, isDragging, isSnapped, isInstalled, selectedPartId, part.id]);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.set(...position);
    }
  }, [position]);

  const handleClick = (e: any) => {
    e.stopPropagation();
    if (isManualMode && !isDragging) {
      setSelectedPartId(selectedPartId === part.id ? null : part.id);
    }
  };

  const finalPosition = isInstalled ? part.assembledPosition : position;

  return (
    <mesh
      ref={meshRef}
      position={finalPosition}
      rotation={part.assembledRotation}
      geometry={geometry}
      material={material}
      castShadow
      receiveShadow
      onClick={handleClick}
      onPointerDown={isManualMode && !isInstalled ? handlePointerDown : undefined}
    />
  );
}
