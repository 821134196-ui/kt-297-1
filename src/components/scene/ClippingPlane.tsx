import { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import useSceneStore from '../../store/sceneStore';
import { useClipping } from '../../hooks/useClipping';

interface ClippingPlaneProps {
  enabled?: boolean;
  position?: [number, number, number];
  normal?: [number, number, number];
  planeSize?: number;
}

export default function ClippingPlane({
  enabled,
  position,
  normal = [0, 1, 0],
  planeSize = 20,
}: ClippingPlaneProps) {
  const { scene } = useThree();
  const planeMeshRef = useRef<THREE.Mesh>(null);
  const edgeRef = useRef<THREE.LineSegments>(null);
  
  const isClipping = useSceneStore((state) => state.isClipping);
  const clippingPlanePosition = useSceneStore((state) => state.clippingPlanePosition);
  const setClippingPlanePosition = useSceneStore((state) => state.setClippingPlanePosition);
  
  const actualEnabled = enabled !== undefined ? enabled : isClipping;
  const actualPosition = position || clippingPlanePosition;
  
  const { clippingPlane, handlePointerDown } = useClipping({
    enabled: actualEnabled,
    position: actualPosition,
    normal,
    onPositionChange: (newPosition) => {
      if (!position) {
        setClippingPlanePosition(newPosition);
      }
    },
  });

  const planeGeometry = useMemo(() => {
    return new THREE.PlaneGeometry(planeSize, planeSize);
  }, [planeSize]);

  const planeMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
  }, []);

  const edgeGeometry = useMemo(() => {
    const edges = new THREE.EdgesGeometry(new THREE.PlaneGeometry(planeSize, planeSize));
    return edges;
  }, [planeSize]);

  const edgeMaterial = useMemo(() => {
    return new THREE.LineBasicMaterial({
      color: 0x00ffff,
      linewidth: 2,
    });
  }, []);

  useEffect(() => {
    if (!actualEnabled) {
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh && object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((mat) => {
            if (mat instanceof THREE.MeshStandardMaterial || 
                mat instanceof THREE.MeshBasicMaterial ||
                mat instanceof THREE.MeshPhongMaterial ||
                mat instanceof THREE.MeshLambertMaterial) {
              mat.clippingPlanes = [];
              mat.clipShadows = false;
            }
          });
        }
      });
      return;
    }

    scene.traverse((object) => {
      if (object instanceof THREE.Mesh && object.material && object !== planeMeshRef.current) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((mat) => {
          if (mat instanceof THREE.MeshStandardMaterial || 
              mat instanceof THREE.MeshBasicMaterial ||
              mat instanceof THREE.MeshPhongMaterial ||
              mat instanceof THREE.MeshLambertMaterial) {
            if (!mat.clippingPlanes || mat.clippingPlanes.length === 0) {
              mat.clippingPlanes = [clippingPlane];
              mat.clipShadows = true;
            } else {
              const hasPlane = mat.clippingPlanes.some(p => p === clippingPlane);
              if (!hasPlane) {
                mat.clippingPlanes = [...mat.clippingPlanes, clippingPlane];
              }
            }
          }
        });
      }
    });
  }, [actualEnabled, clippingPlane, scene]);

  useEffect(() => {
    if (planeMeshRef.current) {
      const normalVec = new THREE.Vector3(...normal).normalize();
      const quaternion = new THREE.Quaternion();
      quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normalVec);
      planeMeshRef.current.quaternion.copy(quaternion);
      planeMeshRef.current.position.set(...actualPosition);
    }
    if (edgeRef.current) {
      const normalVec = new THREE.Vector3(...normal).normalize();
      const quaternion = new THREE.Quaternion();
      quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normalVec);
      edgeRef.current.quaternion.copy(quaternion);
      edgeRef.current.position.set(...actualPosition);
    }
  }, [actualPosition, normal]);

  if (!actualEnabled) {
    return null;
  }

  return (
    <group>
      <mesh
        ref={planeMeshRef}
        geometry={planeGeometry}
        material={planeMaterial}
        onPointerDown={handlePointerDown}
      />
      <lineSegments
        ref={edgeRef}
        geometry={edgeGeometry}
        material={edgeMaterial}
        onPointerDown={handlePointerDown}
      />
    </group>
  );
}
