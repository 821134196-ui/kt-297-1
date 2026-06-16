import * as THREE from 'three';
import type { WoodMaterialConfig } from '../types/joint';

export const defaultWoodMaterialConfig: WoodMaterialConfig = {
  color: '#8B4513',
  roughness: 0.7,
  metalness: 0.1,
};

function generateWoodGrainTexture(width = 512, height = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createLinearGradient(0, 0, width, 0);
  gradient.addColorStop(0, '#A0522D');
  gradient.addColorStop(0.5, '#8B4513');
  gradient.addColorStop(1, '#A0522D');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 80; i++) {
    const x = Math.random() * width;
    const grainWidth = Math.random() * 3 + 1;
    const alpha = Math.random() * 0.3 + 0.1;
    ctx.strokeStyle = `rgba(60, 30, 10, ${alpha})`;
    ctx.lineWidth = grainWidth;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    for (let y = 0; y < height; y += 10) {
      const offsetX = Math.sin(y * 0.02 + i) * 8;
      ctx.lineTo(x + offsetX, y);
    }
    ctx.stroke();
  }

  for (let i = 0; i < 200; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = Math.random() * 2 + 0.5;
    const alpha = Math.random() * 0.2 + 0.05;
    ctx.fillStyle = `rgba(100, 50, 20, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createWoodMaterial(config: Partial<WoodMaterialConfig> = {}): THREE.MeshStandardMaterial {
  const mergedConfig = { ...defaultWoodMaterialConfig, ...config };
  const woodGrainTexture = generateWoodGrainTexture();

  const material = new THREE.MeshStandardMaterial({
    color: mergedConfig.color,
    roughness: mergedConfig.roughness,
    metalness: mergedConfig.metalness,
    map: woodGrainTexture,
    roughnessMap: woodGrainTexture,
  });

  return material;
}
