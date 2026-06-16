import { create } from 'zustand';
import type { AnimationMode, PlayState } from '../types/animation';

interface SceneState {
  isExploded: boolean;
  explosionProgress: number;
  animationMode: AnimationMode;
  playState: PlayState;
  currentStep: number;
  animationSpeed: number;
  isClipping: boolean;
  clippingPlanePosition: [number, number, number];
  selectedPartId: string | null;
  highlightedPartIds: string[];
  isManualMode: boolean;
  installedPartIds: string[];
  validationMessage: string | null;
  cameraTarget: [number, number, number];

  setExploded: (exploded: boolean) => void;
  setExplosionProgress: (progress: number) => void;
  setAnimationMode: (mode: AnimationMode) => void;
  setPlayState: (state: PlayState) => void;
  setCurrentStep: (step: number) => void;
  setAnimationSpeed: (speed: number) => void;
  toggleClipping: () => void;
  setClippingPlanePosition: (pos: [number, number, number]) => void;
  setSelectedPartId: (id: string | null) => void;
  setHighlightedPartIds: (ids: string[]) => void;
  setIsManualMode: (manual: boolean) => void;
  addInstalledPart: (partId: string) => void;
  removeInstalledPart: (partId: string) => void;
  setInstalledParts: (ids: string[]) => void;
  setValidationMessage: (msg: string | null) => void;
  resetScene: () => void;
}

const useSceneStore = create<SceneState>((set) => ({
  isExploded: false,
  explosionProgress: 0,
  animationMode: 'idle',
  playState: 'stopped',
  currentStep: 0,
  animationSpeed: 1,
  isClipping: false,
  clippingPlanePosition: [0, 0, 0],
  selectedPartId: null,
  highlightedPartIds: [],
  isManualMode: false,
  installedPartIds: [],
  validationMessage: null,
  cameraTarget: [0, 0, 0],

  setExploded: (exploded) => set({ isExploded: exploded }),
  setExplosionProgress: (progress) => set({ explosionProgress: progress }),
  setAnimationMode: (mode) => set({ animationMode: mode }),
  setPlayState: (state) => set({ playState: state }),
  setCurrentStep: (step) => set({ currentStep: step }),
  setAnimationSpeed: (speed) => set({ animationSpeed: speed }),
  toggleClipping: () => set((state) => ({ isClipping: !state.isClipping })),
  setClippingPlanePosition: (pos) => set({ clippingPlanePosition: pos }),
  setSelectedPartId: (id) => set({ selectedPartId: id }),
  setHighlightedPartIds: (ids) => set({ highlightedPartIds: ids }),
  setIsManualMode: (manual) => set({ isManualMode: manual }),
  addInstalledPart: (partId) =>
    set((state) => ({
      installedPartIds: [...state.installedPartIds, partId],
    })),
  removeInstalledPart: (partId) =>
    set((state) => ({
      installedPartIds: state.installedPartIds.filter((id) => id !== partId),
    })),
  setInstalledParts: (ids) => set({ installedPartIds: ids }),
  setValidationMessage: (msg) => set({ validationMessage: msg }),
  resetScene: () =>
    set({
      isExploded: false,
      explosionProgress: 0,
      animationMode: 'idle',
      playState: 'stopped',
      currentStep: 0,
      selectedPartId: null,
      highlightedPartIds: [],
      isManualMode: false,
      installedPartIds: [],
      validationMessage: null,
    }),
}));

export default useSceneStore;
