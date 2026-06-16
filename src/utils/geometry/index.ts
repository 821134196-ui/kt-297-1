import * as THREE from 'three';
import { createColumnGeo, createBeamGeo, createBaseGeo } from './basicWoodGeo';
import { createDovetailTenonGeo, createDovetailMortiseGeo, type DovetailParams } from './dovetailGeo';
import { createMantouTenonGeo, createColumnWithMantouGeo, type MantouTenonParams, type ColumnWithMantouParams } from './mantouGeo';
import { createGutouFangGeo, createColumnTopGeo, type GutouFangParams, type ColumnTopParams } from './gutouGeo';
import { createDouGeo, createGongGeo, type DouParams, type GongParams } from './dougongGeo';

export type GeometryType =
  | 'box'
  | 'cylinder'
  | 'sphere'
  | 'column'
  | 'beam'
  | 'fang'
  | 'base'
  | 'column-base'
  | 'dovetail-tenon'
  | 'dovetail-mortise'
  | 'mantou-tenon'
  | 'column-with-mantou'
  | 'gutou-mortise'
  | 'gutou-fang'
  | 'column-head'
  | 'lu-dou'
  | 'san-dou'
  | 'hua-gong'
  | 'ni-dao-gong'
  | 'dou'
  | 'gong';

export type GeometryParams = Record<string, number>;

const geometryCreators: Record<string, (params: GeometryParams) => THREE.BufferGeometry> = {
  'box': (params) => new THREE.BoxGeometry(params.width || 1, params.height || 1, params.depth || 1),
  'cylinder': (params) => {
    const geo = new THREE.CylinderGeometry(params.radius || 0.5, params.radius || 0.5, params.height || 1, 32);
    geo.translate(0, (params.height || 1) / 2, 0);
    return geo;
  },
  'sphere': (params) => new THREE.SphereGeometry(params.radius || 0.5, 32, 32),
  'column': (params) => createColumnGeo(params.radius, params.height),
  'beam': (params) => createBeamGeo(params.width, params.height, params.depth),
  'fang': (params) => createBeamGeo(params.width || 0.3, params.height || 0.5, params.depth || 5),
  'base': (params) => createBaseGeo(params.width, params.height, params.depth),
  'column-base': (params) => createColumnGeo(params.radius, params.height),
  'dovetail-tenon': (params) => createDovetailTenonGeo(params as DovetailParams),
  'dovetail-mortise': (params) => createDovetailMortiseGeo(params as DovetailParams),
  'mantou-tenon': (params) => createMantouTenonGeo(params as MantouTenonParams),
  'column-with-mantou': (params) => createColumnWithMantouGeo(params as ColumnWithMantouParams),
  'gutou-mortise': (params) => createGutouFangGeo(params as GutouFangParams),
  'gutou-fang': (params) => createGutouFangGeo(params as GutouFangParams),
  'column-head': (params) => createColumnTopGeo(params as ColumnTopParams),
  'lu-dou': (params) => createDouGeo(params as DouParams),
  'san-dou': (params) => createDouGeo(params as DouParams),
  'dou': (params) => createDouGeo(params as DouParams),
  'hua-gong': (params) => createGongGeo(params as GongParams),
  'ni-dao-gong': (params) => createGongGeo(params as GongParams),
  'gong': (params) => createGongGeo(params as GongParams),
};

export function getGeometry(type: string, params: GeometryParams = {}): THREE.BufferGeometry {
  const creator = geometryCreators[type];
  if (creator) {
    return creator(params);
  }
  console.warn(`Unknown geometry type: ${type}, using default box geometry`);
  return new THREE.BoxGeometry(50, 50, 50);
}

export { createColumnGeo, createBeamGeo, createBaseGeo } from './basicWoodGeo';
export { createDovetailTenonGeo, createDovetailMortiseGeo } from './dovetailGeo';
export type { DovetailParams } from './dovetailGeo';
export { createMantouTenonGeo, createColumnWithMantouGeo } from './mantouGeo';
export type { MantouTenonParams, ColumnWithMantouParams } from './mantouGeo';
export { createGutouFangGeo, createColumnTopGeo } from './gutouGeo';
export type { GutouFangParams, ColumnTopParams } from './gutouGeo';
export { createDouGeo, createGongGeo } from './dougongGeo';
export type { DouParams, GongParams } from './dougongGeo';
