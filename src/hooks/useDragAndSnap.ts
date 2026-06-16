import { useRef, useState, useCallback, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { JointPart } from '../types/joint';
import { checkSnapTarget } from '../utils/validation';
import type { ValidationRule } from '../types/scheme';

interface UseDragAndSnapProps {
  part: JointPart;
  initialPosition: [number, number, number];
  onDragStart?: (part: JointPart) => void;
  onDragEnd?: (part: JointPart, position: [number, number, number], isSnapped: boolean) => void;
  onPositionChange?: (position: [number, number, number]) => void;
  isInstalled?: boolean;
  validationRule?: ValidationRule;
}

interface UseDragAndSnapReturn {
  position: [number, number, number];
  isDragging: boolean;
  isSnapped: boolean;
  handlePointerDown: (e: any) => void;
}

export function useDragAndSnap({
  part,
  initialPosition,
  onDragStart,
  onDragEnd,
  onPositionChange,
  isInstalled = false,
  validationRule,
}: UseDragAndSnapProps): UseDragAndSnapReturn {
  const { camera, gl, raycaster, pointer } = useThree();
  
  const [isDragging, setIsDragging] = useState(false);
  const [isSnapped, setIsSnapped] = useState(false);
  
  const positionRef = useRef<[number, number, number]>([...initialPosition]);
  const targetPositionRef = useRef<[number, number, number]>([...initialPosition]);
  const dragPlaneRef = useRef<THREE.Plane>(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0));
  const dragOffsetRef = useRef<THREE.Vector3>(new THREE.Vector3());
  const meshRef = useRef<THREE.Mesh | null>(null);

  const updatePosition = useCallback((newPosition: [number, number, number]) => {
    targetPositionRef.current = [...newPosition];
    if (onPositionChange) {
      onPositionChange(newPosition);
    }
  }, [onPositionChange]);

  const handlePointerDown = useCallback((e: any) => {
    if (isInstalled) return;
    
    e.stopPropagation();
    e.target.setPointerCapture(e.pointerId);
    
    setIsDragging(true);
    meshRef.current = e.target as THREE.Mesh;
    
    const intersectPoint = e.point.clone();
    const planeNormal = new THREE.Vector3(0, 1, 0);
    dragPlaneRef.current.setFromNormalAndCoplanarPoint(planeNormal, intersectPoint);
    
    const worldPos = new THREE.Vector3(...positionRef.current);
    dragOffsetRef.current.copy(worldPos).sub(intersectPoint);
    
    if (onDragStart) {
      onDragStart(part);
    }
  }, [part, isInstalled, onDragStart]);

  const handlePointerMove = useCallback((e: PointerEvent) => {
    if (!isDragging || !meshRef.current) return;
    
    const mouse = new THREE.Vector2(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1
    );
    
    raycaster.setFromCamera(mouse, camera);
    
    const intersectPoint = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(dragPlaneRef.current, intersectPoint)) {
      const newPos = intersectPoint.add(dragOffsetRef.current);
      const newPosition: [number, number, number] = [newPos.x, newPos.y, newPos.z];
      
      if (validationRule) {
        const snapResult = checkSnapTarget(part, newPosition, validationRule);
        if (snapResult.shouldSnap) {
          setIsSnapped(true);
          updatePosition(snapResult.snapPosition);
          return;
        }
      }
      
      setIsSnapped(false);
      updatePosition(newPosition);
    }
  }, [isDragging, camera, raycaster, part, validationRule, updatePosition]);

  const handlePointerUp = useCallback((e: PointerEvent) => {
    if (!isDragging) return;
    
    setIsDragging(false);
    
    if (meshRef.current) {
      (meshRef.current as any).releasePointerCapture(e.pointerId);
    }
    
    if (onDragEnd) {
      onDragEnd(part, targetPositionRef.current, isSnapped);
    }
    
    meshRef.current = null;
  }, [isDragging, part, isSnapped, onDragEnd]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerUp);
    }
    
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, handlePointerMove, handlePointerUp]);

  useFrame((_, delta) => {
    const lerpFactor = Math.min(delta * 10, 1);
    
    for (let i = 0; i < 3; i++) {
      positionRef.current[i] += (targetPositionRef.current[i] - positionRef.current[i]) * lerpFactor;
    }
  });

  return {
    position: positionRef.current,
    isDragging,
    isSnapped,
    handlePointerDown,
  };
}
