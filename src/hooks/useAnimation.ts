import { useCallback, useEffect, useRef } from 'react';
import useSceneStore from '../store/sceneStore';
import useSchemeStore from '../store/schemeStore';
import type { AssemblyStep } from '../types/scheme';

export function useAnimation() {
  const {
    animationMode,
    playState,
    currentStep,
    animationSpeed,
    explosionProgress,
    isExploded,
    setCurrentStep,
    setPlayState,
    setAnimationMode,
    setExplosionProgress,
    setExploded,
    setHighlightedPartIds,
    addInstalledPart,
    removeInstalledPart,
    setInstalledParts,
    setAnimationSpeed,
  } = useSceneStore();

  const scheme = useSchemeStore((state) => state.getCurrentScheme());
  const stepProgressRef = useRef(0);

  const assemblyOrder = scheme?.assemblyOrder || [];
  const totalSteps = assemblyOrder.length;

  const playAssembly = useCallback(() => {
    setAnimationMode('assemble');
    setPlayState('playing');
    setCurrentStep(0);
    setInstalledParts([]);
    stepProgressRef.current = 0;
    if (assemblyOrder.length > 0) {
      setHighlightedPartIds(assemblyOrder[0]?.highlight || []);
    }
  }, [setAnimationMode, setPlayState, setCurrentStep, setInstalledParts, setHighlightedPartIds, assemblyOrder]);

  const playDisassembly = useCallback(() => {
    setAnimationMode('disassemble');
    setPlayState('playing');
    if (totalSteps > 0) {
      setCurrentStep(totalSteps - 1);
      setInstalledParts(assemblyOrder.map((s) => s.partId));
    }
    stepProgressRef.current = 0;
  }, [setAnimationMode, setPlayState, setCurrentStep, setInstalledParts, totalSteps, assemblyOrder]);

  const togglePlay = useCallback(() => {
    if (playState === 'playing') {
      setPlayState('paused');
    } else if (playState === 'paused') {
      setPlayState('playing');
    } else {
      playAssembly();
    }
  }, [playState, setPlayState, playAssembly]);

  const nextStep = useCallback(() => {
    if (currentStep < totalSteps - 1) {
      const nextStepIndex = currentStep + 1;
      const step = assemblyOrder[nextStepIndex];
      setCurrentStep(nextStepIndex);
      setHighlightedPartIds(step.highlight);
      if (step.action === 'install') {
        addInstalledPart(step.partId);
      } else {
        removeInstalledPart(step.partId);
      }
    }
  }, [currentStep, totalSteps, assemblyOrder, setCurrentStep, setHighlightedPartIds, addInstalledPart, removeInstalledPart]);

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      const prevStepIndex = currentStep - 1;
      const step = assemblyOrder[currentStep];
      setCurrentStep(prevStepIndex);
      setHighlightedPartIds(assemblyOrder[prevStepIndex].highlight);
      if (step.action === 'install') {
        removeInstalledPart(step.partId);
      } else {
        addInstalledPart(step.partId);
      }
    }
  }, [currentStep, assemblyOrder, setCurrentStep, setHighlightedPartIds, addInstalledPart, removeInstalledPart]);

  const resetAnimation = useCallback(() => {
    setAnimationMode('idle');
    setPlayState('stopped');
    setCurrentStep(0);
    setExplosionProgress(0);
    setHighlightedPartIds([]);
    setInstalledParts([]);
    stepProgressRef.current = 0;
  }, [setAnimationMode, setPlayState, setCurrentStep, setExplosionProgress, setHighlightedPartIds, setInstalledParts]);

  const toggleExplosion = useCallback(() => {
    setExploded(!isExploded);
  }, [isExploded, setExploded]);

  const stepTo = useCallback((stepIndex: number) => {
    if (stepIndex < 0 || stepIndex >= totalSteps) return;
    setCurrentStep(stepIndex);
    setHighlightedPartIds(assemblyOrder[stepIndex]?.highlight || []);
    const installed = assemblyOrder
      .slice(0, stepIndex + 1)
      .filter((s) => s.action === 'install')
      .map((s) => s.partId);
    setInstalledParts(installed);
  }, [totalSteps, assemblyOrder, setCurrentStep, setHighlightedPartIds, setInstalledParts]);

  useEffect(() => {
    if (scheme && assemblyOrder.length > 0 && playState === 'stopped') {
      setHighlightedPartIds(assemblyOrder[0]?.highlight || []);
    }
  }, [scheme?.id, assemblyOrder.length, setHighlightedPartIds, playState]);

  return {
    animationMode,
    playState,
    currentStep,
    totalSteps,
    animationSpeed,
    currentStepData: assemblyOrder[currentStep] as AssemblyStep | undefined,
    playAssembly,
    playDisassembly,
    togglePlay,
    nextStep,
    prevStep,
    resetAnimation,
    toggleExplosion,
    stepTo,
    setAnimationSpeed,
    stepProgressRef,
  };
}
