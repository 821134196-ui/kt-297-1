export type AnimationMode = 'idle' | 'assemble' | 'disassemble' | 'explode' | 'manual';

export type PlayState = 'stopped' | 'playing' | 'paused';

export interface AnimationState {
  mode: AnimationMode;
  playState: PlayState;
  currentStep: number;
  totalSteps: number;
  speed: number;
  progress: number;
}
