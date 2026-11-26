import {
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Info,
  Layers,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HERO_MEDIA } from '../data/exhibitionData';
import { createProceduralCastleTextures } from '../three/proceduralTextures';
import {
  buildZuherosCastleAssembly,
  CASTLE_HOTSPOTS,
  CastleHotspot,
  ScanViewMode,
} from '../three/zuherosCastleModel';
import { ResilientImage } from './ResilientImage';

interface ProjectedHotspot {
  id: string;
  x: number;
  y: number;
  visible: boolean;
}

const DEFAULT_CAMERA_POS: [number, number, number] = [10.8, 7.2, 11.4];
const DEFAULT_TARGET: [number, number, number] = [0.2, 2.3, 0.0];

// Pre-allocated math helpers outside render loop (zero GC)
const _projVec = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3(...DEFAULT_CAMERA_POS);
const _targetLookAt = new THREE.Vector3(...DEFAULT_TARGET);

interface Castle3DViewProps {
  onReturnToDocumentary?: () => void;
  fromChapter02?: boolean;
  embedded?: boolean;
  minimalHud?: boolean;
  guidedHotspotId?: string | null;
  autoOrbit?: boolean;
}

export function Castle3DView({
  onReturnToDocumentary,
  fromChapter02 = false,
  embedded = false,
  minimalHud = false,
  guidedHotspotId = null,
  autoOrbit = false,
}: Castle3DViewProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const hotspotElsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  const [scanMode, setScanMode] = useState<ScanViewMode>('hybrid');
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(
    guidedHotspotId ?? 'keep'
  );
  const [autoRotate, setAutoRotate] = useState(autoOrbit);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [showDossier, setShowDossier] = useState(true);
  const [webglError, setWebglError] = useState(false);
  const [azimuthDeg, setAzimuthDeg] = useState(42);
  const userInteractedRef = useRef(false);

  // Refs bridging React controls to the single-init Three.js instance
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const transitionActiveRef = useRef(false);
  const autoRotateRef = useRef(autoRotate);
  const setScanModeThreeRef = useRef<((mode: ScanViewMode) => void) | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const hotspotStatesRef = useRef<Record<string, ProjectedHotspot>>({});

  useEffect(() => {
    if (embedded) {
      setAutoRotate(autoOrbit);
    }
  }, [embedded, autoOrbit]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
      requestRenderRef.current?.();
    }
  }, [autoRotate]);

  useEffect(() => {
    setScanModeThreeRef.current?.(scanMode);
    requestRenderRef.current?.();
  }, [scanMode]);

  // Keyboard shortcut 'H' to toggle HUD cinema mode (standalone mode)
  useEffect(() => {
    if (minimalHud) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H') {
        if (
          document.activeElement?.tagName !== 'INPUT' &&
          document.activeElement?.tagName !== 'TEXTAREA'
        ) {
          setDockCollapsed((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [minimalHud]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL via GPU renderer string (never UA)
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight - 64;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Scene & Horizon Fog
    const scene = new THREE.Scene();
    const bgColor = new THREE.Color('#0d1014');
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2('#0d1014', 0.024);

    // Procedural Studio Environment Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(...DEFAULT_CAMERA_POS);
    cameraRef.current = camera;

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 5.5;
    controls.maxDistance = 26;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minPolarAngle = 0.18;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 0.65;
    controls.update();
    controlsRef.current = controls;

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x88a8c8, 0x3b3126, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffdfb0, 2.35);
    keyLight.position.set(11, 14, 9);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 36;
    keyLight.shadow.camera.left = -9;
    keyLight.shadow.camera.right = 9;
    keyLight.shadow.camera.top = 9;
    keyLight.shadow.camera.bottom = -9;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7ca7cc, 0.95);
    rimLight.position.set(-10, 8, -11);
    scene.add(rimLight);

    // Build Procedural Textures & Composite Castle Assembly
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createProceduralCastleTextures(maxAniso);
    const castle = buildZuherosCastleAssembly(textures);
    scene.add(castle.root);
    setScanModeThreeRef.current = castle.setScanMode;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Project 3D Hotspot Coordinates directly onto DOM overlay elements (no React re-render per frame)
    const updateProjectedHotspots = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;

      for (const spot of CASTLE_HOTSPOTS) {
        _projVec.set(spot.position[0], spot.position[1], spot.position[2]);
        _projVec.project(camera);
        const isBehind = _projVec.z > 1;
        const sx = ((_projVec.x + 1) / 2) * w;
        const sy = ((-_projVec.y + 1) / 2) * h;
        const visible = !isBehind && sx > 20 && sx < w - 20 && sy > 20 && sy < h - 20;

        hotspotStatesRef.current[spot.id] = { id: spot.id, x: sx, y: sy, visible };
        const el = hotspotElsRef.current[spot.id];
        if (el) {
          el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
          el.style.opacity = visible ? '1' : '0';
          el.style.pointerEvents = visible ? 'auto' : 'none';
        }
      }

      // Sync top-right azimuth compass angle gently
      const dx = camera.position.x - controls.target.x;
      const dz = camera.position.z - controls.target.z;
      const deg = Math.round(((Math.atan2(dx, dz) * 180) / Math.PI + 360) % 360);
      setAzimuthDeg((prev) => (Math.abs(prev - deg) >= 2 ? deg : prev));
    };

    // Coalesced render-on-demand + software-WebGL pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const delta = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        let needsMoreFrames = false;

        if (transitionActiveRef.current) {
          const lambda = 5.5;
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            _targetCamPos.x,
            lambda,
            delta
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            _targetCamPos.y,
            lambda,
            delta
          );
          camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            _targetCamPos.z,
            lambda,
            delta
          );

          controls.target.x = THREE.MathUtils.damp(
            controls.target.x,
            _targetLookAt.x,
            lambda,
            delta
          );
          controls.target.y = THREE.MathUtils.damp(
            controls.target.y,
            _targetLookAt.y,
            lambda,
            delta
          );
          controls.target.z = THREE.MathUtils.damp(
            controls.target.z,
            _targetLookAt.z,
            lambda,
            delta
          );

          const camDist = camera.position.distanceTo(_targetCamPos);
          const tgtDist = controls.target.distanceTo(_targetLookAt);
          if (camDist < 0.04 && tgtDist < 0.03) {
            camera.position.copy(_targetCamPos);
            controls.target.copy(_targetLookAt);
            transitionActiveRef.current = false;
          } else {
            needsMoreFrames = true;
          }
        }

        const controlsChanged = controls.update();
        if (controlsChanged || (!isSoftwareGl && autoRotateRef.current)) {
          needsMoreFrames = true;
        }

        renderer.render(scene, camera);
        updateProjectedHotspots();

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;

    const onControlsStart = () => {
      transitionActiveRef.current = false;
      userInteractedRef.current = true;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight - 64;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => onResize())
        : null;
    resizeObserver?.observe(container);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      castle.dispose();
      textures.masonryMap.dispose();
      textures.masonryBump.dispose();
      textures.courtyardMap.dispose();
      textures.cliffDetailMap.dispose();
      envTex.dispose();
      renderer.dispose();

      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const focusCameraPreset = (
    camPos: [number, number, number],
    targetPos: [number, number, number],
    hotspotId: string | null
  ) => {
    _targetCamPos.set(camPos[0], camPos[1], camPos[2]);
    _targetLookAt.set(targetPos[0], targetPos[1], targetPos[2]);
    transitionActiveRef.current = true;
    setSelectedHotspotId(hotspotId);
    requestRenderRef.current?.();
  };

  // Sync guided camera choreography from documentary narration cue
  useEffect(() => {
    if (!guidedHotspotId) return;
    const spot = CASTLE_HOTSPOTS.find((h) => h.id === guidedHotspotId);
    if (!spot) return;
    setSelectedHotspotId(spot.id);
    if (!userInteractedRef.current) {
      _targetCamPos.set(spot.cameraPos[0], spot.cameraPos[1], spot.cameraPos[2]);
      _targetLookAt.set(spot.target[0], spot.target[1], spot.target[2]);
      transitionActiveRef.current = true;
      requestRenderRef.current?.();
    }
  }, [guidedHotspotId]);

  const adjustZoom = (factor: number) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    const offset = camera.position.clone().sub(controls.target);
    const nextDist = THREE.MathUtils.clamp(offset.length() * factor, 5.5, 26);
    offset.setLength(nextDist);
    const nextPos = controls.target.clone().add(offset);
    _targetCamPos.copy(nextPos);
    _targetLookAt.copy(controls.target);
    transitionActiveRef.current = true;
    requestRenderRef.current?.();
  };

  const activeHotspot: CastleHotspot | null =
    CASTLE_HOTSPOTS.find((h) => h.id === selectedHotspotId) ?? null;

  return (
    <section
      aria-label="3D Castillo-Palacio de Zuheros Photogrammetry Viewport"
      className={`relative w-full overflow-hidden bg-[#0d1014] select-none ${
        embedded ? 'h-full min-h-[360px]' : 'h-[calc(100vh-4rem)] min-h-[600px]'
      }`}
    >
      {/* Dedicated WebGL Mount Container */}
      {!webglError ? (
        <div
          ref={mountRef}
          className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0d1014]">
          <ResilientImage
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            fallbackTitle="Castillo-Palacio de Zuheros"
            fallbackSubtitle="3D Photogrammetry Fallback View"
            className="w-full h-full object-cover opacity-50 documentary-grade"
          />
        </div>
      )}

      {/* Projected 3D Spatial Hotspot Callout Pins */}
      {!webglError && (
        <div
          aria-hidden="false"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {CASTLE_HOTSPOTS.map((spot) => {
            const isSelected = selectedHotspotId === spot.id;
            return (
              <button
                key={spot.id}
                ref={(el) => {
                  hotspotElsRef.current[spot.id] = el;
                }}
                type="button"
                onClick={() => focusCameraPreset(spot.cameraPos, spot.target, spot.id)}
                className="absolute top-0 left-0 -translate-x-1/2 -translate-y-full pb-2 group focus-visible:outline-none"
                style={{ opacity: 0 }}
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`px-2.5 py-1 rounded-sm border text-[11px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-[#151515] border-[#E9C178] text-[#E9C178]'
                        : 'bg-[#101010]/90 border-[#C6A15B]/35 text-[#F5EBDD] group-hover:border-[#E9C178]'
                    }`}
                  >
                    {spot.label}
                  </div>
                  <div
                    aria-hidden="true"
                    className={`w-px h-5 ${
                      isSelected ? 'bg-[#E9C178]' : 'bg-[#C9BBA5]/50'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`w-2 h-2 rotate-45 border ${
                      isSelected
                        ? 'bg-[#E9C178] border-[#E9C178]'
                        : 'bg-[#101010] border-[#E9C178]'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Top-Left Minimal Title Overlay (hidden in embedded minimalHud mode) */}
      {!minimalHud && (
        <div className="pointer-events-none absolute top-5 left-5 md:left-10 z-20 max-w-md space-y-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9C178]">
              Capítulo 02 · Reconstrucción y Análisis Arquitectónico 3D
            </p>
            <h1 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-[#F5EBDD] tracking-tight mt-0.5">
              Castillo-Palacio de Zuheros
            </h1>
            <p className="text-xs text-[#C9BBA5]/80 mt-1">
              Arrastra para orbitar · Rueda para acercar · Pulsa los marcadores
            </p>
          </div>
          {onReturnToDocumentary && (
            <button
              type="button"
              onClick={onReturnToDocumentary}
              className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] bg-[#151515]/95 border border-[#C6A15B] text-[#E9C178] rounded-sm hover:bg-[#C6A15B] hover:text-[#101010] transition-colors"
            >
              <span>
                {fromChapter02 ? 'Volver al Capítulo 02' : 'Volver al Documental'}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Top-Right Compact Orbital Orientation Gizmo */}
      {!minimalHud && (
        <div
          aria-label={`Camera azimuth ${azimuthDeg} degrees`}
          className="pointer-events-none absolute top-5 right-5 md:right-10 z-20 hidden sm:flex flex-col items-center gap-1"
        >
          <div className="w-16 h-16 rounded-full border border-[#C6A15B]/30 bg-[#101010]/80 flex items-center justify-center relative">
            <svg viewBox="0 0 64 64" className="w-full h-full">
              <circle
                cx="32"
                cy="32"
                r="24"
                fill="none"
                stroke="rgba(198,161,91,0.28)"
                strokeWidth="1"
                strokeDasharray="2 3"
              />
              <ellipse
                cx="32"
                cy="32"
                rx="24"
                ry="10"
                fill="none"
                stroke="rgba(158,196,216,0.4)"
                strokeWidth="1"
                transform={`rotate(${azimuthDeg} 32 32)`}
              />
              <circle cx="32" cy="32" r="4" fill="#E9C178" />
            </svg>
          </div>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#C9BBA5]/80 tabular-nums">
            AZ {azimuthDeg}° · 656 m
          </span>
        </div>
      )}

      {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      {!minimalHud && (
      <div
        className={`absolute left-1/2 -translate-x-1/2 z-30 transition-transform duration-300 w-[min(940px,94vw)] ${
          dockCollapsed ? 'bottom-0 translate-y-[calc(100%-36px)]' : 'bottom-4'
        }`}
      >
        {/* Collapse / Expand Toggle Handle */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] bg-[#151515]/95 border border-b-0 border-[#C6A15B]/30 text-[#E9C178] rounded-t-sm hover:text-[#F5EBDD] transition-colors"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Mostrar Controles 3D</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Ocultar Controles (H)</span>
              </>
            )}
          </button>
        </div>

        {/* Main Consolidated Dock Surface (No backdrop-filter over WebGL) */}
        <div className="bg-[#151515]/95 border border-[#C6A15B]/30 rounded-sm p-3.5 md:p-4 space-y-3 specimen-elevation">
          {/* Row 1: Render Layer Modes + Camera Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Scan Layer Mode Selector */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Modo de visualización 3D">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C6A15B] mr-1">
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Capa:</span>
              </span>
              {(
                [
                  { id: 'hybrid', label: 'Híbrido' },
                  { id: 'textured', label: 'Mampostería' },
                  { id: 'wireframe', label: 'Malla Wireframe' },
                  { id: 'pointcloud', label: 'Nube de Puntos' },
                ] as const
              ).map((mode) => {
                const active = scanMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setScanMode(mode.id)}
                    className={`px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C6A15B] border-[#C6A15B] text-[#101010]'
                        : 'bg-[#101010] border-[#C6A15B]/20 text-[#C9BBA5] hover:border-[#C6A15B]/55 hover:text-[#F5EBDD]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            {/* Viewport Actions */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => adjustZoom(0.8)}
                aria-label="Acercar"
                title="Acercar"
                className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#C6A15B]/25 bg-[#101010] text-[#F5EBDD] hover:border-[#E9C178] transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => adjustZoom(1.25)}
                aria-label="Alejar"
                title="Alejar"
                className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#C6A15B]/25 bg-[#101010] text-[#F5EBDD] hover:border-[#E9C178] transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-pressed={autoRotate}
                title="Rotación automática"
                className={`inline-flex items-center gap-1.5 px-2.5 h-8 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm border transition-colors whitespace-nowrap ${
                  autoRotate
                    ? 'bg-[#A75E42] border-[#A75E42] text-[#F5EBDD]'
                    : 'bg-[#101010] border-[#C6A15B]/25 text-[#C9BBA5] hover:border-[#E9C178]'
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Órbita</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  focusCameraPreset(DEFAULT_CAMERA_POS, DEFAULT_TARGET, null)
                }
                title="Restablecer vista"
                className="inline-flex items-center gap-1 px-2.5 h-8 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm border border-[#C6A15B]/25 bg-[#101010] text-[#C9BBA5] hover:border-[#E9C178] hover:text-[#F5EBDD] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reiniciar</span>
              </button>
              <button
                type="button"
                onClick={() => setShowDossier((prev) => !prev)}
                aria-expanded={showDossier}
                title="Notas arquitectónicas"
                className={`inline-flex items-center gap-1 px-2.5 h-8 text-[11px] font-semibold uppercase tracking-[0.08em] rounded-sm border transition-colors whitespace-nowrap ${
                  showDossier
                    ? 'border-[#E9C178] text-[#E9C178] bg-[#1C1A17]'
                    : 'border-[#C6A15B]/25 text-[#C9BBA5] bg-[#101010]'
                }`}
              >
                <Info className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Ficha</span>
              </button>
            </div>
          </div>

          {/* Row 2: Camera Focus Presets */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#C6A15B]/15">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#C9BBA5]/75 mr-1">
              <Compass className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span className="hidden sm:inline">Enfoque:</span>
            </span>
            <button
              type="button"
              onClick={() =>
                focusCameraPreset(DEFAULT_CAMERA_POS, DEFAULT_TARGET, null)
              }
              className={`px-2.5 py-1 text-[11px] font-medium rounded-sm border transition-colors whitespace-nowrap ${
                selectedHotspotId === null
                  ? 'border-[#E9C178] bg-[#E9C178]/15 text-[#E9C178]'
                  : 'border-[#C6A15B]/15 bg-[#101010] text-[#C9BBA5] hover:text-[#F5EBDD]'
              }`}
            >
              Vista General
            </button>
            {CASTLE_HOTSPOTS.map((spot) => {
              const active = selectedHotspotId === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() =>
                    focusCameraPreset(spot.cameraPos, spot.target, spot.id)
                  }
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-sm border transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#E9C178] bg-[#E9C178]/15 text-[#E9C178]'
                      : 'border-[#C6A15B]/15 bg-[#101010] text-[#C9BBA5] hover:text-[#F5EBDD]'
                  }`}
                >
                  {spot.label}
                </button>
              );
            })}
          </div>

          {/* Row 3: Compact Architectural Dossier Bar (expandable inside dock) */}
          {showDossier && (
            <div className="pt-2.5 border-t border-[#C6A15B]/15 grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs">
              <div className="md:col-span-8 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#E9C178]">
                  <Eye className="w-3.5 h-3.5" />
                  <span>
                    {activeHotspot
                      ? `${activeHotspot.label} · ${activeHotspot.era}`
                      : 'Castillo-Palacio de Zuheros · Origen Medieval y Siglo XVI'}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#C9BBA5]">
                  {activeHotspot
                    ? activeHotspot.description
                    : 'Fortaleza estratégica en ubicación elevada entre Córdoba y el Reino de Granada. Conserva elementos defensivos medievales, incluida su torre del siglo XII, y transformaciones renacentistas del siglo XVI.'}
                </p>
              </div>

              <div className="md:col-span-4 md:border-l md:border-[#C6A15B]/15 md:pl-4 grid grid-cols-2 gap-2 text-[11px] tabular-nums">
                <div>
                  <span className="block text-[#C9BBA5]/60 uppercase tracking-wider">
                    Época Principal
                  </span>
                  <span className="text-[#F5EBDD] font-medium">S. XII y XVI</span>
                </div>
                <div>
                  <span className="block text-[#C9BBA5]/60 uppercase tracking-wider">
                    Visualización
                  </span>
                  <span className="text-[#E9C178] font-medium">Modelo 3D</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      )}
    </section>
  );
}
