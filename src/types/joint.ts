export type PartType =
  | 'column'
  | 'beam'
  | 'fang'
  | 'dou'
  | 'gong'
  | 'tenon'
  | 'mortise'
  | 'base';

export type JointType = 'dovetail' | 'mantou' | 'gutou' | 'dougong';

export interface GeometryConfig {
  type: string;
  params: Record<string, number>;
}

export interface WoodMaterialConfig {
  color: string;
  roughness: number;
  metalness: number;
}

export interface JointPart {
  id: string;
  name: string;
  type: PartType;
  jointType?: JointType;
  geometry: GeometryConfig;
  material: WoodMaterialConfig;
  assembledPosition: [number, number, number];
  assembledRotation: [number, number, number];
  explodedOffset: [number, number, number];
  snapTolerance: number;
  connectsTo: string[];
  infoId: string;
}

export interface ComponentInfo {
  id: string;
  name: string;
  type: PartType;
  description: string;
  function: string;
  history: string;
  craft: string;
  stressDiagram?: string;
}
