import { useRef, useCallback, useMemo } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface UseClippingProps {
  enabled?: boolean;
  position?: [number, number, number];
  normal?: [number, number, number];
  onPositionChange?: (position: [number, number, number]) => void;
}

interface UseClippingReturn {
  clippingPlane: THREE.Plane;
  isDragging: boolean;
  handlePointerDown: (e: any) => void;
  applyClippingToMaterial: (material: THREE.Material) => void;
}

export function useClipping({
  enabled = false,
  position = [0, 0, 0],
  normal = [0, 1, 0],
  onPositionChange,
}: UseClippingProps = {}): UseClippingReturn {
  const { camera, raycaster } = useThree();
  
  const isDraggingRef = useRef(false);
  const dragOffsetRef = useRef<number>(0);
  const planeHelperRef = useRef<THREE.Mesh | null>(null);
  
  const clippingPlane = useMemo(() => {
    const plane = new THREE.Plane();
    plane.setFromNormalAndCoplanarPoint(
      new THREE.Vector3(...normal).normalize(),
      new THREE.Vector3(...position)
    );
    return plane;
  }, []);

  const updatePlanePosition = useCallback((newPosition: [number, number, number]) => {
    const normalVec = new THREE.Vector3(...normal).normalize();
    clippingPlane.setFromNormalAndCoplanarPoint(normalVec, new THREE.Vector3(...newPosition));
    if (onPositionChange) {
      onPositionChange(newPosition);
    }
  }, [clippingPlane, normal, onPositionChange]);

  const handlePointerDown = useCallback((e: any) => {
    if (!enabled) return;
    
    e.stopPropagation();
    e.target.setPointerCapture(e.pointerId);
    
    isDraggingRef.current = true;
    planeHelperRef.current = e.target as THREE.Mesh;
    
    const intersectPoint = e.point.clone();
    const normalVec = new THREE.Vector3(...normal).normalize();
    dragOffsetRef.current = intersectPoint.dot(normalVec) - clippingPlane.constant;
    
    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!isDraggingRef.current) return;
      
      const mouse = new THREE.Vector2(
        (moveEvent.clientX / window.innerWidth) * 2 - 1,
        -(moveEvent.clientY / window.innerHeight) * 2 + 1
      );
      
      raycaster.setFromCamera(mouse, camera);
      
      const tempPlane = new THREE.Plane();
      tempPlane.copy(clippingPlane);
      tempPlane.translate(new THREE.Vector3(0, dragOffsetRef.current, 0));
      
      const intersectPoint = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(tempPlane, intersectPoint)) {
        const normalVec = new THREE.Vector3(...normal).normalize();
        const newConstant = -intersectPoint.dot(normalVec) - dragOffsetRef.current;
        clippingPlane.constant = newConstant;
        
        const newPosition: [number, number, number] = [
          intersectPoint.x,
          intersectPoint.y,
          intersectPoint.z,
        ];
        
        if (onPositionChange) {
          onPositionChange(newPosition);
        }
      }
    };
    
    const handlePointerUp = (upEvent: PointerEvent) => {
      isDraggingRef.current = false;
      if (planeHelperRef.current) {
        (planeHelperRef.current as any).releasePointerCapture(upEvent.pointerId);
      }
      planeHelperRef.current = null;
      
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
    
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  }, [enabled, normal, camera, raycaster, clippingPlane, onPositionChange]);

  const applyClippingToMaterial = useCallback((material: THREE.Material) => {
    if (material instanceof THREE.MeshStandardMaterial || 
        material instanceof THREE.MeshBasicMaterial ||
        material instanceof THREE.MeshPhongMaterial ||
        material instanceof THREE.MeshLambertMaterial) {
      material.clippingPlanes = enabled ? [clippingPlane] : [];
      material.clipShadows = true;
    }
  }, [enabled, clippingPlane]);

  useFrame(() => {
    const normalVec = new THREE.Vector3(...normal).normalize();
    const currentNormal = clippingPlane.normal;
    if (!currentNormal.equals(normalVec)) {
      const constant = clippingPlane.constant;
      clippingPlane.normal.copy(normalVec);
      clippingPlane.constant = constant;
    }
  });

  return {
    clippingPlane,
    isDragging: isDraggingRef.current,
    handlePointerDown,
    applyClippingToMaterial,
  };
}
