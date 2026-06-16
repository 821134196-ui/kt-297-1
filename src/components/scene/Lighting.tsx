import { useRef, useMemo } from 'react';
import * as THREE from 'three';

interface LightingProps {
  castShadow?: boolean;
}

export default function Lighting({ castShadow = true }: LightingProps) {
  const directionalRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);

  const lightConfig = useMemo(
    () => ({
      main: {
        position: [10, 15, 10] as [number, number, number],
        color: '#FFF5E0',
        intensity: 1.5,
      },
      ambient: {
        color: '#F5F0E6',
        intensity: 0.4,
      },
      rim: {
        position: [-8, 8, -10] as [number, number, number],
        color: '#FFE4B5',
        intensity: 0.6,
      },
    }),
    []
  );

  return (
    <>
      <ambientLight
        color={lightConfig.ambient.color}
        intensity={lightConfig.ambient.intensity}
      />

      <directionalLight
        ref={directionalRef}
        position={lightConfig.main.position}
        color={lightConfig.main.color}
        intensity={lightConfig.main.intensity}
        castShadow={castShadow}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0001}
      />

      <directionalLight
        ref={rimLightRef}
        position={lightConfig.rim.position}
        color={lightConfig.rim.color}
        intensity={lightConfig.rim.intensity}
        castShadow={false}
      />
    </>
  );
}
