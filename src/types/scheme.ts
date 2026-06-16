import type { JointPart } from './joint';

export interface AssemblyStep {
  step: number;
  partId: string;
  action: 'install' | 'remove';
  description: string;
  highlight: string[];
}

export interface ValidationRule {
  schemeId: string;
  prerequisites: Record<string, string[]>;
  snapPoints: Record<string, [number, number, number]>;
}

export type SchemeCategory = 'building' | 'joint';

export interface Scheme {
  id: string;
  name: string;
  category: SchemeCategory;
  description: string;
  thumbnail: string;
  parts: JointPart[];
  assemblyOrder: AssemblyStep[];
  validationRule: ValidationRule;
}
