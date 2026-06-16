import { useMemo } from 'react';
import * as THREE from 'three';
import type { JointPart } from '../../types/joint';
import JointModel from './JointModel';

interface ExplosionGroupProps {
  parts: JointPart[];
  progress: number;
  selectedPartId?: string | null;
  highlightedPartIds?: string[];
  onPartClick?: (part: JointPart) => void;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVector3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export default function ExplosionGroup({
  parts,
  progress,
  selectedPartId = null,
  highlightedPartIds = [],
  onPartClick,
}: ExplosionGroupProps) {
  const clampedProgress = THREE.MathUtils.clamp(progress, 0, 1);

  const explodedParts = useMemo(() => {
    return parts.map((part) => {
      const explodedPosition: [number, number, number] = [
        part.assembledPosition[0] + part.explodedOffset[0],
        part.assembledPosition[1] + part.explodedOffset[1],
        part.assembledPosition[2] + part.explodedOffset[2],
      ];

      const currentPosition = lerpVector3(
        part.assembledPosition,
        explodedPosition,
        clampedProgress
      );

      return {
        part,
        position: currentPosition,
      };
    });
  }, [parts, clampedProgress]);

  return (
    <group>
      {explodedParts.map(({ part, position }) => (
        <JointModel
          key={part.id}
          part={part}
          position={position}
          isSelected={selectedPartId === part.id}
          isHighlighted={highlightedPartIds.includes(part.id)}
          onClick={onPartClick}
        />
      ))}
    </group>
  );
}
