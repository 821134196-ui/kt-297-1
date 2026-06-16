import * as THREE from 'three';
import type { JointPart } from '../types/joint';
import type { ValidationRule } from '../types/scheme';

export function getPartName(partId: string, parts: JointPart[]): string {
  const part = parts.find(p => p.id === partId);
  return part?.name || partId;
}

export function validateAssembly(
  currentPartId: string,
  installedParts: string[],
  rules: ValidationRule
): { valid: boolean; message?: string } {
  const prereqs = rules.prerequisites[currentPartId] || [];
  const missing = prereqs.filter(p => !installedParts.includes(p));
  if (missing.length > 0) {
    const partNames = missing.map(id => {
      const part = Object.entries(rules.snapPoints).find(([partId]) => partId === id);
      return part ? id : id;
    });
    return {
      valid: false,
      message: `需先安装：${partNames.join('、')}`,
    };
  }
  return { valid: true };
}

export function checkSnapTarget(
  draggedPart: JointPart,
  worldPosition: [number, number, number],
  rules: ValidationRule
): { shouldSnap: boolean; snapPosition: [number, number, number] } {
  const target = rules.snapPoints[draggedPart.id];
  if (!target) {
    return { shouldSnap: false, snapPosition: [0, 0, 0] };
  }
  const dist = new THREE.Vector3(...worldPosition).distanceTo(new THREE.Vector3(...target));
  if (dist < draggedPart.snapTolerance) {
    return { shouldSnap: true, snapPosition: target };
  }
  return { shouldSnap: false, snapPosition: [0, 0, 0] };
}
