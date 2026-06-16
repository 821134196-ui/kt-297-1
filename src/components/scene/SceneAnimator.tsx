import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import useSceneStore from '../../store/sceneStore';
import useSchemeStore from '../../store/schemeStore';

export default function SceneAnimator() {
  const {
    animationMode,
    playState,
    currentStep,
    animationSpeed,
    isExploded,
    setCurrentStep,
    setPlayState,
    setExplosionProgress,
    setHighlightedPartIds,
    addInstalledPart,
    removeInstalledPart,
  } = useSceneStore();

  const scheme = useSchemeStore((state) => state.getCurrentScheme());
  const stepProgressRef = useRef(0);

  const assemblyOrder = scheme?.assemblyOrder || [];
  const totalSteps = assemblyOrder.length;

  useFrame((_, delta) => {
    if (!scheme) return;

    const speed = animationSpeed * delta * 0.8;

    const currentExplosion = useSceneStore.getState().explosionProgress;
    const targetExplosion = isExploded ? 1 : 0;
    const diff = targetExplosion - currentExplosion;
    if (Math.abs(diff) > 0.001) {
      const newProgress = currentExplosion + diff * Math.min(speed * 3, 1);
      setExplosionProgress(newProgress);
    }

    if (playState !== 'playing') return;

    if (animationMode === 'assemble') {
      stepProgressRef.current += speed;
      if (stepProgressRef.current >= 1) {
        stepProgressRef.current = 0;
        const state = useSceneStore.getState();
        if (state.currentStep < totalSteps - 1) {
          const nextStepIndex = state.currentStep + 1;
          const step = assemblyOrder[nextStepIndex];
          setCurrentStep(nextStepIndex);
          setHighlightedPartIds(step.highlight);
          if (step.action === 'install') {
            addInstalledPart(step.partId);
          } else {
            removeInstalledPart(step.partId);
          }
        } else {
          setPlayState('stopped');
        }
      }
    } else if (animationMode === 'disassemble') {
      stepProgressRef.current += speed;
      if (stepProgressRef.current >= 1) {
        stepProgressRef.current = 0;
        const state = useSceneStore.getState();
        if (state.currentStep > 0) {
          const step = assemblyOrder[state.currentStep];
          const prevStepIndex = state.currentStep - 1;
          setCurrentStep(prevStepIndex);
          setHighlightedPartIds(assemblyOrder[prevStepIndex]?.highlight || []);
          if (step.action === 'install') {
            removeInstalledPart(step.partId);
          } else {
            addInstalledPart(step.partId);
          }
        } else {
          setPlayState('stopped');
        }
      }
    }
  });

  return null;
}
