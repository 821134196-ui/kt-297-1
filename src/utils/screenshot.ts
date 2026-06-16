export function takeScreenshot(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  renderer: { domElement: HTMLCanvasElement },
  canvas: HTMLCanvasElement
): string {
  const width = canvas.width;
  const height = canvas.height;
  const pixels = new Uint8Array(width * height * 4);
  gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);

  const flippedCanvas = document.createElement('canvas');
  flippedCanvas.width = width;
  flippedCanvas.height = height;
  const ctx = flippedCanvas.getContext('2d')!;
  const imageData = ctx.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const srcIdx = (y * width + x) * 4;
      const dstIdx = ((height - 1 - y) * width + x) * 4;
      imageData.data[dstIdx] = pixels[srcIdx];
      imageData.data[dstIdx + 1] = pixels[srcIdx + 1];
      imageData.data[dstIdx + 2] = pixels[srcIdx + 2];
      imageData.data[dstIdx + 3] = pixels[srcIdx + 3];
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return flippedCanvas.toDataURL('image/png');
}

export function downloadImage(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function generateShareCardImage(
  canvas: HTMLCanvasElement,
  title: string,
  description: string
): string {
  const cardWidth = 800;
  const cardHeight = 600;
  const padding = 40;

  const cardCanvas = document.createElement('canvas');
  cardCanvas.width = cardWidth;
  cardCanvas.height = cardHeight;
  const ctx = cardCanvas.getContext('2d')!;

  const gradient = ctx.createLinearGradient(0, 0, 0, cardHeight);
  gradient.addColorStop(0, '#2C1810');
  gradient.addColorStop(1, '#1A0F0A');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, cardWidth, cardHeight);

  const imageHeight = 350;
  const imageY = padding + 80;
  const imageWidth = cardWidth - padding * 2;
  ctx.drawImage(canvas, padding, imageY, imageWidth, imageHeight);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 32px "Microsoft YaHei", "PingFang SC", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(title, padding, padding + 45);

  ctx.fillStyle = '#D4A574';
  ctx.font = '18px "Microsoft YaHei", "PingFang SC", sans-serif';
  ctx.textAlign = 'left';

  const maxWidth = cardWidth - padding * 2;
  const lineHeight = 28;
  const words = description.split('');
  let line = '';
  let y = imageY + imageHeight + 40;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line, padding, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, padding, y);

  ctx.fillStyle = '#8B4513';
  ctx.font = '14px "Microsoft YaHei", "PingFang SC", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('榫卯 · 传承千年的建筑智慧', cardWidth - padding, cardHeight - padding);

  return cardCanvas.toDataURL('image/png');
}
