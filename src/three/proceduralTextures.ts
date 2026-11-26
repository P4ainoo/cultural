import * as THREE from 'three';

export interface CastleTextures {
  masonryMap: THREE.CanvasTexture;
  masonryBump: THREE.CanvasTexture;
  courtyardMap: THREE.CanvasTexture;
  cliffDetailMap: THREE.CanvasTexture;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createProceduralCastleTextures(
  maxAnisotropy: number
): CastleTextures {
  const rand = seededRandom(1240);

  // 1. Sunlit Andalusian ashlar limestone masonry (color + bump)
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Mortar base
  cCtx.fillStyle = '#8b7e6d';
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#363636';
  bCtx.fillRect(0, 0, w, h);

  const rows = 16;
  const rowH = h / rows;

  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    const cols = r % 2 === 0 ? 8 : 9;
    const offset = r % 2 === 0 ? 0 : -w / (cols * 2);
    let x = offset;

    for (let c = 0; c <= cols; c++) {
      const blockW = (w / cols) * (0.85 + rand() * 0.3);
      const tone = 165 + Math.floor(rand() * 38);
      const warmR = Math.min(255, tone + 22);
      const warmG = Math.min(255, tone + 8);
      const warmB = Math.max(0, tone - 18);

      cCtx.fillStyle = `rgb(${warmR}, ${warmG}, ${warmB})`;
      cCtx.fillRect(x + 2, y + 2, blockW - 4, rowH - 4);

      // Subtle weathering speckles
      for (let s = 0; s < 14; s++) {
        const sx = x + 3 + rand() * Math.max(2, blockW - 6);
        const sy = y + 3 + rand() * Math.max(2, rowH - 6);
        cCtx.fillStyle =
          rand() > 0.5 ? 'rgba(65, 55, 42, 0.14)' : 'rgba(245, 235, 221, 0.14)';
        cCtx.fillRect(sx, sy, 2 + rand() * 4, 2 + rand() * 3);
      }

      const bumpVal = 155 + Math.floor(rand() * 70);
      bCtx.fillStyle = `rgb(${bumpVal}, ${bumpVal}, ${bumpVal})`;
      bCtx.fillRect(x + 2, y + 2, blockW - 4, rowH - 4);

      x += blockW;
    }
  }

  const masonryMap = new THREE.CanvasTexture(colorCanvas);
  masonryMap.colorSpace = THREE.SRGBColorSpace;
  masonryMap.wrapS = THREE.RepeatWrapping;
  masonryMap.wrapT = THREE.RepeatWrapping;
  masonryMap.repeat.set(2, 2);
  masonryMap.anisotropy = maxAnisotropy;

  const masonryBump = new THREE.CanvasTexture(bumpCanvas);
  masonryBump.wrapS = THREE.RepeatWrapping;
  masonryBump.wrapT = THREE.RepeatWrapping;
  masonryBump.repeat.set(2, 2);
  masonryBump.anisotropy = maxAnisotropy;

  // 2. Courtyard Flagstone Paving
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 512;
  pCanvas.height = 512;
  const pCtx = pCanvas.getContext('2d')!;
  pCtx.fillStyle = '#47423c';
  pCtx.fillRect(0, 0, 512, 512);

  for (let py = 0; py < 512; py += 32) {
    for (let px = 0; px < 512; px += 32) {
      const shade = 92 + Math.floor(rand() * 36);
      pCtx.fillStyle = `rgb(${shade + 8}, ${shade + 2}, ${shade - 8})`;
      pCtx.fillRect(px + 2, py + 2, 28, 28);
    }
  }
  // Subtle moss patches in courtyard
  for (let m = 0; m < 18; m++) {
    pCtx.fillStyle = 'rgba(72, 92, 58, 0.28)';
    pCtx.beginPath();
    pCtx.arc(rand() * 512, rand() * 512, 10 + rand() * 24, 0, Math.PI * 2);
    pCtx.fill();
  }

  const courtyardMap = new THREE.CanvasTexture(pCanvas);
  courtyardMap.colorSpace = THREE.SRGBColorSpace;
  courtyardMap.wrapS = THREE.RepeatWrapping;
  courtyardMap.wrapT = THREE.RepeatWrapping;
  courtyardMap.repeat.set(3, 3);
  courtyardMap.anisotropy = maxAnisotropy;

  // 3. Limestone Cliff Grain
  const kCanvas = document.createElement('canvas');
  kCanvas.width = 512;
  kCanvas.height = 512;
  const kCtx = kCanvas.getContext('2d')!;
  kCtx.fillStyle = '#7b7c79';
  kCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) {
    const v = 75 + Math.floor(rand() * 95);
    kCtx.fillStyle = `rgba(${v + 4}, ${v + 2}, ${v - 2}, 0.25)`;
    kCtx.fillRect(rand() * 512, rand() * 512, 3 + rand() * 18, 2 + rand() * 8);
  }

  const cliffDetailMap = new THREE.CanvasTexture(kCanvas);
  cliffDetailMap.colorSpace = THREE.SRGBColorSpace;
  cliffDetailMap.wrapS = THREE.RepeatWrapping;
  cliffDetailMap.wrapT = THREE.RepeatWrapping;
  cliffDetailMap.repeat.set(3, 3);
  cliffDetailMap.anisotropy = maxAnisotropy;

  return { masonryMap, masonryBump, courtyardMap, cliffDetailMap };
}
