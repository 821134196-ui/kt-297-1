import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import Lighting from './Lighting';
import ExplosionGroup from './ExplosionGroup';
import SceneAnimator from './SceneAnimator';
import ClippingPlane from './ClippingPlane';
import useSchemeStore from '../../store/schemeStore';
import useSceneStore from '../../store/sceneStore';
import type { JointPart } from '../../types/joint';

interface SceneRootProps {
  className?: string;
}

function ResizeHandler() {
  const { gl, size } = useThree();
  
  useEffect(() => {
    const handleResize = () => {
      const canvas = gl.domElement;
      if (canvas && canvas.parentElement) {
        const parent = canvas.parentElement;
        const w = parent.clientWidth;
        const h = parent.clientHeight;
        if (w > 0 && h > 0) {
          gl.setSize(w, h, false);
        }
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [gl, size]);
  
  return null;
}

export default function SceneRoot({ className }: SceneRootProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const getCurrentScheme = useSchemeStore((state) => state.getCurrentScheme);
  const explosionProgress = useSceneStore((state) => state.explosionProgress);
  const selectedPartId = useSceneStore((state) => state.selectedPartId);
  const highlightedPartIds = useSceneStore((state) => state.highlightedPartIds);
  const isClipping = useSceneStore((state) => state.isClipping);
  const clippingPlanePosition = useSceneStore((state) => state.clippingPlanePosition);
  const setSelectedPartId = useSceneStore((state) => state.setSelectedPartId);
  const cameraTarget = useSceneStore((state) => state.cameraTarget);

  const currentScheme = getCurrentScheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePartClick = (part: JointPart) => {
    if (selectedPartId === part.id) {
      setSelectedPartId(null);
    } else {
      setSelectedPartId(part.id);
    }
  };

  return (
    <div ref={containerRef} className={className} style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        shadows
        camera={{ position: [15, 12, 15], fov: 45 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, localClippingEnabled: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#2a1a0f']} />
        <fog attach="fog" args={['#2a1a0f', 30, 60]} />
        <ResizeHandler />
        <Suspense fallback={null}>
          <Lighting castShadow />

          <SceneAnimator />

          {isClipping && (
            <ClippingPlane
              enabled={isClipping}
              position={clippingPlanePosition}
            />
          )}

          {currentScheme && (
            <ExplosionGroup
              parts={currentScheme.parts}
              progress={explosionProgress}
              selectedPartId={selectedPartId}
              highlightedPartIds={highlightedPartIds}
              onPartClick={handlePartClick}
            />
          )}

          <OrbitControls
            makeDefault
            enableDamping
            dampingFactor={0.05}
            minDistance={5}
            maxDistance={50}
            target={cameraTarget}
          />

          <gridHelper args={[20, 20, 0x555555, 0x333333]} position={[0, -0.01, 0]} />
        </Suspense>
      </Canvas>
    </div>
  );
}
