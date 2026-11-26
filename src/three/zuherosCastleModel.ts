import * as THREE from 'three';
import { CastleTextures } from './proceduralTextures';

export type ScanViewMode = 'hybrid' | 'textured' | 'wireframe' | 'pointcloud';

export interface CastleHotspot {
  id: string;
  label: string;
  subtitle: string;
  era: string;
  position: [number, number, number];
  cameraPos: [number, number, number];
  target: [number, number, number];
  description: string;
}

export const CASTLE_HOTSPOTS: CastleHotspot[] = [
  {
    id: 'watchtower',
    label: 'Atalaya y Posición Estratégica',
    subtitle: 'Dominación Musulmana · Control Territorial',
    era: 'Periodo Musulmán',
    position: [-2.85, 4.95, 0.2],
    cameraPos: [-8.5, 6.2, 6.8],
    target: [-2.6, 3.6, 0.2],
    description:
      'Su origen se vincula a una antigua fortaleza situada en una posición estratégica, desde la que se podía controlar el territorio y una importante vía de comunicación entre Córdoba y el Reino de Granada.',
  },
  {
    id: 'keep',
    label: 'Torre del Siglo XII',
    subtitle: 'Elementos Defensivos de Origen Árabe',
    era: 'Siglo XII',
    position: [2.45, 5.15, -0.55],
    cameraPos: [8.8, 6.6, 6.6],
    target: [2.2, 3.8, -0.5],
    description:
      'Uno de los principales testimonios de este pasado es el Castillo-Palacio de Zuheros. Su estructura conserva elementos defensivos de origen árabe, entre ellos una torre del siglo XII.',
  },
  {
    id: 'courtyard',
    label: 'Carácter Renacentista',
    subtitle: 'Transformaciones del Siglo XVI',
    era: 'Siglo XVI',
    position: [-0.2, 2.75, 0.1],
    cameraPos: [-1.2, 7.6, 7.2],
    target: [-0.2, 2.5, 0.0],
    description:
      'Posteriormente, durante el siglo XVI, el edificio experimentó transformaciones que dieron lugar a su carácter renacentista, reflejando los cambios que experimentó el municipio a lo largo del tiempo.',
  },
  {
    id: 'barbican',
    label: 'Espolón y Fortaleza Medieval',
    subtitle: 'Vía entre Córdoba y el Reino de Granada',
    era: 'Origen Estratégico',
    position: [4.2, 1.55, 1.45],
    cameraPos: [9.5, 4.4, 8.2],
    target: [3.4, 1.4, 1.2],
    description:
      'El desarrollo histórico de Zuheros está relacionado con el periodo de dominación musulmana, anclado en esta antigua fortaleza desde la que se dominaba el territorio.',
  },
];

export interface ZuherosCastleAssembly {
  root: THREE.Group;
  solidGroup: THREE.Group;
  wireframeGroup: THREE.Group;
  pointCloud: THREE.Points;
  setScanMode: (mode: ScanViewMode) => void;
  dispose: () => void;
}

function cliffElevation(x: number, z: number): number {
  const distSq = (x * x) / 42 + (z * z) / 24;
  const falloff = Math.exp(-distSq * 1.15);

  // Steep promontory plateau under the castle footprint
  const plateau =
    Math.abs(x) < 4.4 && Math.abs(z) < 2.6
      ? 2.15
      : Math.max(0, 2.15 - Math.max(Math.abs(x) - 4.4, Math.abs(z) - 2.6, 0) * 0.48);

  const ridges =
    Math.sin(x * 1.45 + 0.6) * Math.cos(z * 1.65 - 0.3) * 0.42 +
    Math.sin(x * 3.1 - z * 2.4) * 0.22 +
    Math.cos(x * 5.2 + z * 4.7) * 0.09;

  // Eastern barbican shelf steps lower
  const eastShelf = x > 2.4 && z > -0.5 ? -0.55 : 0;

  return Math.max(-1.6, (plateau * 0.85 + 1.1 * falloff + ridges * (1 - falloff * 0.35) + eastShelf) * (0.4 + 0.6 * falloff) - 0.1);
}

export function buildZuherosCastleAssembly(
  textures: CastleTextures
): ZuherosCastleAssembly {
  const root = new THREE.Group();
  const solidGroup = new THREE.Group();
  const wireframeGroup = new THREE.Group();

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Shared PBR Materials (roughness varies >= 0.25 between masonry, rock, metal, slate)
  const stoneMasonryMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xe6d4b8,
      map: textures.masonryMap,
      bumpMap: textures.masonryBump,
      bumpScale: 0.045,
      roughness: 0.86,
      metalness: 0.04,
    })
  );

  const weatheredTowerMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xd9c3a3,
      map: textures.masonryMap,
      bumpMap: textures.masonryBump,
      bumpScale: 0.055,
      roughness: 0.9,
      metalness: 0.05,
    })
  );

  const courtyardMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xbcb3a5,
      map: textures.courtyardMap,
      roughness: 0.92,
      metalness: 0.02,
    })
  );

  const darkRecessMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x201d19,
      roughness: 0.95,
      metalness: 0.05,
    })
  );

  const bronzeTrimMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xc6a15b,
      roughness: 0.32,
      metalness: 0.82,
    })
  );

  const foliageMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x3b4d34,
      roughness: 0.88,
      metalness: 0.02,
    })
  );

  // Wireframe Materials (hybrid architectural mesh overlay)
  const wireCyanMat = track(
    new THREE.LineBasicMaterial({
      color: 0x9ec4d8,
      transparent: true,
      opacity: 0.42,
    })
  );

  const wireGoldMat = track(
    new THREE.LineBasicMaterial({
      color: 0xe9c178,
      transparent: true,
      opacity: 0.55,
    })
  );

  // Helper to add a solid architectural block AND optionally register its structural wireframe
  const addArchBlock = (
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0],
    wireMode: 'cyan' | 'gold' | 'none' = 'cyan',
    castShadow = true
  ) => {
    track(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rot[0], rot[1], rot[2]);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    solidGroup.add(mesh);

    if (wireMode !== 'none') {
      const edges = track(new THREE.EdgesGeometry(geometry, 18));
      const line = new THREE.LineSegments(
        edges,
        wireMode === 'gold' ? wireGoldMat : wireCyanMat
      );
      line.position.copy(mesh.position);
      line.rotation.copy(mesh.rotation);
      wireframeGroup.add(line);
    }

    return mesh;
  };

  // =========================================================================
  // 1. SCULPTED JURASSIC LIMESTONE CLIFF OUTCROP
  // =========================================================================
  const cliffSegX = 76;
  const cliffSegZ = 56;
  const cliffGeo = track(new THREE.PlaneGeometry(16, 11.5, cliffSegX, cliffSegZ));
  cliffGeo.rotateX(-Math.PI / 2);

  const posAttr = cliffGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const cLow = new THREE.Color('#30363b');
  const cMid = new THREE.Color('#7a7872');
  const cHigh = new THREE.Color('#c8baa6');
  const cMoss = new THREE.Color('#3d4c36');
  const tmpColor = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = cliffElevation(x, z);
    posAttr.setY(i, y);

    const hNorm = THREE.MathUtils.clamp((y + 1.4) / 3.6, 0, 1);
    if (hNorm < 0.45) {
      tmpColor.lerpColors(cLow, cMid, hNorm / 0.45);
    } else {
      tmpColor.lerpColors(cMid, cHigh, (hNorm - 0.45) / 0.55);
    }

    // Subtle olive/moss tint along crevices
    const crevice = Math.sin(x * 2.1 + z * 1.9);
    if (crevice > 0.68 && hNorm > 0.2 && hNorm < 0.72) {
      tmpColor.lerp(cMoss, 0.35);
    }

    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  cliffGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  cliffGeo.computeVertexNormals();

  const cliffMat = track(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: textures.cliffDetailMap,
      roughness: 0.94,
      metalness: 0.02,
      flatShading: true,
    })
  );

  const cliffMesh = new THREE.Mesh(cliffGeo, cliffMat);
  cliffMesh.castShadow = true;
  cliffMesh.receiveShadow = true;
  solidGroup.add(cliffMesh);

  // Subtle wireframe grid over the eastern cliff flank (matching photogrammetry scan aesthetic)
  const cliffWireGeo = track(new THREE.WireframeGeometry(cliffGeo));
  const cliffWireMesh = new THREE.LineSegments(
    cliffWireGeo,
    track(
      new THREE.LineBasicMaterial({
        color: 0x89aec4,
        transparent: true,
        opacity: 0.2,
      })
    )
  );
  cliffWireMesh.position.y = 0.015;
  wireframeGroup.add(cliffWireMesh);

  // =========================================================================
  // 2. CASTLE FOUNDATION PLINTH & INNER COURTYARD (PATIO DE ARMAS)
  // =========================================================================
  addArchBlock(new THREE.BoxGeometry(7.2, 1.35, 4.1), stoneMasonryMat, [-0.15, 1.9, 0.05], [0, 0, 0], 'cyan');
  addArchBlock(new THREE.BoxGeometry(5.6, 0.16, 3.3), courtyardMat, [-0.2, 2.6, 0.05], [0, 0, 0], 'none', false);

  // Courtyard recessed olive tree / shrub
  addArchBlock(
    new THREE.CylinderGeometry(0.08, 0.12, 0.65, 8),
    darkRecessMat,
    [-0.1, 2.95, 0.25],
    [0, 0, 0],
    'none'
  );
  addArchBlock(
    new THREE.DodecahedronGeometry(0.45, 1),
    foliageMat,
    [-0.1, 3.38, 0.25],
    [0.2, 0.5, 0.1],
    'none'
  );

  // =========================================================================
  // 3. MOORISH WATCHTOWER (WEST FLANK - 850 D.C.)
  // =========================================================================
  // Battered lower plinth
  addArchBlock(new THREE.CylinderGeometry(1.15, 1.32, 1.2, 4), weatheredTowerMat, [-2.85, 2.75, 0.2], [0, Math.PI / 4, 0], 'cyan');
  // Main watchtower shaft
  addArchBlock(new THREE.BoxGeometry(1.75, 2.8, 1.75), weatheredTowerMat, [-2.85, 3.9, 0.2], [0, 0, 0], 'gold');
  // Upper parapet lip
  addArchBlock(new THREE.BoxGeometry(1.88, 0.22, 1.88), stoneMasonryMat, [-2.85, 5.35, 0.2], [0, 0, 0], 'gold');
  // Embrasure slits
  addArchBlock(new THREE.BoxGeometry(0.14, 0.55, 0.1), darkRecessMat, [-2.85, 4.2, 1.09], [0, 0, 0], 'none', false);
  addArchBlock(new THREE.BoxGeometry(0.14, 0.55, 0.1), darkRecessMat, [-2.85, 3.25, 1.09], [0, 0, 0], 'none', false);
  addArchBlock(new THREE.BoxGeometry(0.1, 0.55, 0.14), darkRecessMat, [-3.74, 4.1, 0.2], [0, 0, 0], 'none', false);

  // =========================================================================
  // 4. 12TH-CENTURY KEEP (TORRE DEL HOMENAJE - EAST FLANK)
  // =========================================================================
  addArchBlock(new THREE.BoxGeometry(2.35, 3.45, 2.25), stoneMasonryMat, [2.45, 3.8, -0.55], [0, 0, 0], 'gold');
  addArchBlock(new THREE.BoxGeometry(2.48, 0.24, 2.38), weatheredTowerMat, [2.45, 5.58, -0.55], [0, 0, 0], 'gold');
  // Twin mullioned Ajimez windows
  addArchBlock(new THREE.BoxGeometry(0.24, 0.62, 0.12), darkRecessMat, [2.25, 4.35, 0.58], [0, 0, 0], 'none', false);
  addArchBlock(new THREE.BoxGeometry(0.24, 0.62, 0.12), darkRecessMat, [2.65, 4.35, 0.58], [0, 0, 0], 'none', false);
  addArchBlock(new THREE.CylinderGeometry(0.035, 0.035, 0.6, 8), bronzeTrimMat, [2.45, 4.35, 0.58], [0, 0, 0], 'none', false);

  // =========================================================================
  // 5. PERIMETER CURTAIN WALLS & NORTHWEST CYLINDRICAL TURRET
  // =========================================================================
  // South curtain wall (front facing camera)
  addArchBlock(new THREE.BoxGeometry(4.6, 1.55, 0.48), stoneMasonryMat, [-0.25, 3.25, 1.85], [0, 0, 0], 'cyan');
  // North curtain wall (back)
  addArchBlock(new THREE.BoxGeometry(4.6, 1.65, 0.48), weatheredTowerMat, [-0.25, 3.3, -1.75], [0, 0, 0], 'cyan');
  // Courtyard Renaissance Loggia Arcades (2 arched bays)
  addArchBlock(new THREE.BoxGeometry(2.4, 1.15, 0.35), stoneMasonryMat, [-0.4, 3.15, -1.3], [0, 0, 0], 'cyan');
  addArchBlock(new THREE.BoxGeometry(0.45, 0.72, 0.38), darkRecessMat, [-0.9, 2.95, -1.28], [0, 0, 0], 'none', false);
  addArchBlock(new THREE.BoxGeometry(0.45, 0.72, 0.38), darkRecessMat, [0.1, 2.95, -1.28], [0, 0, 0], 'none', false);

  // Northwest circular corner turret
  addArchBlock(new THREE.CylinderGeometry(0.55, 0.62, 2.75, 16), weatheredTowerMat, [-2.55, 3.55, -1.72], [0, 0, 0], 'cyan');
  // Southeast gate bastion & arched portal
  addArchBlock(new THREE.CylinderGeometry(0.58, 0.66, 2.25, 16), stoneMasonryMat, [2.25, 3.05, 1.65], [0, 0, 0], 'cyan');
  addArchBlock(new THREE.BoxGeometry(1.55, 1.45, 0.55), stoneMasonryMat, [3.15, 2.65, 1.05], [0, -0.25, 0], 'cyan');
  addArchBlock(new THREE.BoxGeometry(0.42, 0.78, 0.6), darkRecessMat, [3.15, 2.35, 1.05], [0, -0.25, 0], 'none', false);

  // =========================================================================
  // 6. EASTERN BARBICAN TERRACE (STEPPING DOWN CLIFF)
  // =========================================================================
  addArchBlock(new THREE.BoxGeometry(2.3, 1.1, 1.85), weatheredTowerMat, [4.15, 1.65, 1.35], [0, -0.18, 0], 'gold');
  addArchBlock(new THREE.BoxGeometry(1.65, 0.85, 1.3), stoneMasonryMat, [4.85, 1.15, 1.85], [0, -0.28, 0], 'cyan');

  // =========================================================================
  // 7. INSTANCED BATTLEMENTS (MERLONS) ACROSS TOWERS & RAMPARTS
  // =========================================================================
  const merlonPositions: [number, number, number][] = [];

  // West Watchtower merlons
  for (let i = -2; i <= 2; i++) {
    merlonPositions.push([-2.85 + i * 0.42, 5.6, 1.04]);
    merlonPositions.push([-2.85 + i * 0.42, 5.6, -0.64]);
  }
  for (let i = -1; i <= 1; i++) {
    merlonPositions.push([-3.69, 5.6, 0.2 + i * 0.42]);
    merlonPositions.push([-2.01, 5.6, 0.2 + i * 0.42]);
  }

  // East Keep merlons
  for (let i = -2; i <= 2; i++) {
    merlonPositions.push([2.45 + i * 0.5, 5.85, 0.55]);
    merlonPositions.push([2.45 + i * 0.5, 5.85, -1.65]);
  }
  for (let i = -1; i <= 1; i++) {
    merlonPositions.push([1.3, 5.85, -0.55 + i * 0.5]);
    merlonPositions.push([3.6, 5.85, -0.55 + i * 0.5]);
  }

  // South & North Curtain wall merlons
  for (let i = -5; i <= 4; i++) {
    merlonPositions.push([i * 0.42, 4.18, 1.98]);
    merlonPositions.push([i * 0.42, 4.26, -1.88]);
  }

  const merlonGeo = track(new THREE.BoxGeometry(0.24, 0.34, 0.24));
  const merlonInst = new THREE.InstancedMesh(merlonGeo, stoneMasonryMat, merlonPositions.length);
  merlonInst.castShadow = true;
  merlonInst.receiveShadow = true;
  const dummy = new THREE.Object3D();

  merlonPositions.forEach((pos, idx) => {
    dummy.position.set(pos[0], pos[1], pos[2]);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    merlonInst.setMatrixAt(idx, dummy.matrix);
  });
  merlonInst.instanceMatrix.needsUpdate = true;
  merlonInst.computeBoundingSphere();
  solidGroup.add(merlonInst);

  // =========================================================================
  // 8. PHOTOGRAMMETRY LIDAR POINT CLOUD OVERLAY
  // =========================================================================
  const pointPositions: number[] = [];
  const pointColors: number[] = [];
  const pCyan = new THREE.Color('#9cd0ea');
  const pGold = new THREE.Color('#e9c178');
  const pStone = new THREE.Color('#d3c5ae');

  // Sample cliff perimeter & rock contours
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    if (i % 2 === 0 || Math.abs(x) > 3.6 || Math.abs(z) > 2.2) {
      pointPositions.push(x, y + 0.04, z);
      const t = THREE.MathUtils.clamp((y + 1.4) / 3.4, 0, 1);
      tmpColor.lerpColors(pCyan, pStone, t);
      pointColors.push(tmpColor.r, tmpColor.g, tmpColor.b);
    }
  }

  // Sample castle silhouette vertices for crisp lidar scan mode
  for (let s = 0; s < 1400; s++) {
    const zone = s % 3;
    let px = 0;
    let py = 0;
    let pz = 0;
    if (zone === 0) {
      // West Watchtower envelope
      px = -2.85 + (((s * 37) % 100) / 100 - 0.5) * 1.9;
      py = 2.4 + (((s * 73) % 100) / 100) * 3.3;
      pz = 0.2 + (((s * 53) % 100) / 100 - 0.5) * 1.9;
    } else if (zone === 1) {
      // East Keep envelope
      px = 2.45 + (((s * 41) % 100) / 100 - 0.5) * 2.5;
      py = 2.3 + (((s * 89) % 100) / 100) * 3.6;
      pz = -0.55 + (((s * 61) % 100) / 100 - 0.5) * 2.4;
    } else {
      // Curtain walls & barbican
      px = -2.2 + (((s * 97) % 100) / 100) * 7.2;
      py = 1.6 + (((s * 29) % 100) / 100) * 2.5;
      pz = (((s * 43) % 100) / 100 - 0.5) * 4.1;
    }
    pointPositions.push(px, py, pz);
    pointColors.push(pGold.r, pGold.g, pGold.b);
  }

  const cloudGeo = track(new THREE.BufferGeometry());
  cloudGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(pointPositions, 3)
  );
  cloudGeo.setAttribute(
    'color',
    new THREE.Float32BufferAttribute(pointColors, 3)
  );

  const cloudMat = track(
    new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
    })
  );

  const pointCloud = new THREE.Points(cloudGeo, cloudMat);

  // =========================================================================
  // 9. GROUND SURVEY COORDINATE GRID & CONTACT SHADOW GROUNDING
  // =========================================================================
  const grid = new THREE.GridHelper(26, 26, 0x4b5c69, 0x222930);
  grid.position.y = -1.62;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.45;
  track(grid.geometry);
  track(grid.material as THREE.Material);
  root.add(grid);

  // Soft radial contact shadow plane beneath cliff mass
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sCtx = shadowCanvas.getContext('2d')!;
  const grad = sCtx.createRadialGradient(128, 128, 24, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 256, 256);
  const shadowTex = track(new THREE.CanvasTexture(shadowCanvas));
  const shadowPlane = new THREE.Mesh(
    track(new THREE.PlaneGeometry(18, 13)),
    track(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    )
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -1.6;
  root.add(shadowPlane);

  root.add(solidGroup);
  root.add(wireframeGroup);
  root.add(pointCloud);

  const setScanMode = (mode: ScanViewMode) => {
    if (mode === 'hybrid') {
      solidGroup.visible = true;
      wireframeGroup.visible = true;
      pointCloud.visible = true;
      cloudMat.size = 0.055;
      cloudMat.opacity = 0.52;
      wireCyanMat.opacity = 0.36;
      wireGoldMat.opacity = 0.52;
    } else if (mode === 'textured') {
      solidGroup.visible = true;
      wireframeGroup.visible = false;
      pointCloud.visible = false;
    } else if (mode === 'wireframe') {
      solidGroup.visible = false;
      wireframeGroup.visible = true;
      pointCloud.visible = false;
      wireCyanMat.opacity = 0.78;
      wireGoldMat.opacity = 0.92;
    } else if (mode === 'pointcloud') {
      solidGroup.visible = false;
      wireframeGroup.visible = false;
      pointCloud.visible = true;
      cloudMat.size = 0.085;
      cloudMat.opacity = 0.95;
    }
  };

  setScanMode('hybrid');

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
  };

  return {
    root,
    solidGroup,
    wireframeGroup,
    pointCloud,
    setScanMode,
    dispose,
  };
}
