import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { BRAND_IMAGES } from '../data/defaults';
import { useLanguage } from '../context/LanguageContext';

type CameraPresetKey = 'facade' | 'aerial' | 'podium' | 'courtyard';

interface PresetConfig {
  pos: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<CameraPresetKey, PresetConfig> = {
  facade: { pos: [21, 13.5, 23], target: [-1.2, 8.2, 0] },
  aerial: { pos: [27, 26, 25], target: [0, 5.5, -2] },
  podium: { pos: [14.5, 4.4, 15.5], target: [0.5, 3.2, 1.5] },
  courtyard: { pos: [0.8, 7.2, 18.5], target: [0, 5.2, -5.5] },
};

function createRoundedRectShape(width: number, depth: number, radius: number): THREE.Shape {
  const hw = width / 2;
  const hd = depth / 2;
  const r = Math.min(radius, hw * 0.45, hd * 0.45);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.absarc(hw - r, -hd + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(hw, hd - r);
  shape.absarc(hw - r, hd - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-hw + r, hd);
  shape.absarc(-hw + r, hd - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-hw, -hd + r);
  shape.absarc(-hw + r, -hd + r, r, Math.PI, Math.PI * 1.5, false);
  return shape;
}

function createLitFacadeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#12151A';
    ctx.fillRect(0, 0, 512, 512);

    const cols = 8;
    const rows = 16;
    const cellW = 512 / cols;
    const cellH = 512 / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Deterministic luxury occupancy lighting pattern
        const hash = Math.sin(r * 19.31 + c * 41.77) * 43758.5453;
        const frac = hash - Math.floor(hash);
        const x = c * cellW + 4;
        const y = r * cellH + 4;
        const w = cellW - 8;
        const h = cellH - 7;

        if (frac > 0.42) {
          const warm = frac > 0.78 ? '#F3D192' : frac > 0.58 ? '#D3A65E' : '#8C6C3A';
          const grad = ctx.createLinearGradient(x, y, x, y + h);
          grad.addColorStop(0, warm);
          grad.addColorStop(1, '#4C391D');
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, w, h);
        } else {
          ctx.fillStyle = '#1A2029';
          ctx.fillRect(x, y, w, h);
        }

        // Dark bronze vertical mullions
        ctx.fillStyle = '#0D0E10';
        ctx.fillRect(c * cellW, r * cellH, 3.5, cellH);
      }
      ctx.fillStyle = '#0E0F12';
      ctx.fillRect(0, r * cellH, 512, 3);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function buildAvenueTower(
  width: number,
  depth: number,
  floors: number,
  materials: {
    ivoryConcrete: THREE.MeshStandardMaterial;
    travertine: THREE.MeshStandardMaterial;
    glass: THREE.MeshStandardMaterial;
    balustrade: THREE.MeshPhysicalMaterial;
    bronze: THREE.MeshStandardMaterial;
    greenery: THREE.MeshStandardMaterial;
  }
): THREE.Group {
  const group = new THREE.Group();
  const floorH = 0.88;
  const podiumH = 2.05;
  const towerH = floors * floorH;

  // Recessed glazed core
  const coreShape = createRoundedRectShape(width - 0.5, depth - 0.5, 0.85);
  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: towerH,
    bevelEnabled: false,
    curveSegments: 10,
  });
  coreGeo.rotateX(-Math.PI / 2);
  const coreMesh = new THREE.Mesh(coreGeo, materials.glass);
  coreMesh.position.y = podiumH;
  coreMesh.castShadow = true;
  coreMesh.receiveShadow = true;
  group.add(coreMesh);

  // Signature sweeping curved-corner white/ivory balcony ribbons (PDF 2 hallmark)
  const slabShape = createRoundedRectShape(width + 0.55, depth + 0.55, 1.35);
  const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
    depth: 0.17,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 14,
  });
  slabGeo.rotateX(-Math.PI / 2);

  // Glass balustrade band above each balcony ribbon
  const railShape = createRoundedRectShape(width + 0.44, depth + 0.44, 1.28);
  const railHole = createRoundedRectShape(width + 0.34, depth + 0.34, 1.22);
  railShape.holes.push(railHole);
  const railGeo = new THREE.ExtrudeGeometry(railShape, {
    depth: 0.31,
    bevelEnabled: false,
    curveSegments: 12,
  });
  railGeo.rotateX(-Math.PI / 2);

  for (let i = 0; i <= floors; i++) {
    const y = podiumH + i * floorH;
    const slab = new THREE.Mesh(slabGeo, materials.ivoryConcrete);
    slab.position.y = y;
    slab.castShadow = true;
    slab.receiveShadow = true;
    group.add(slab);

    if (i < floors) {
      const rail = new THREE.Mesh(railGeo, materials.balustrade);
      rail.position.y = y + 0.17;
      group.add(rail);
    }
  }

  // Warm travertine vertical architectural piers along long elevations
  const pierGeo = new THREE.BoxGeometry(0.42, towerH + 0.3, 0.42);
  const pierXs = [-width * 0.28, 0, width * 0.28];
  pierXs.forEach((px) => {
    const frontPier = new THREE.Mesh(pierGeo, materials.travertine);
    frontPier.position.set(px, podiumH + towerH / 2, depth / 2 + 0.05);
    frontPier.castShadow = true;
    group.add(frontPier);

    const backPier = new THREE.Mesh(pierGeo, materials.travertine);
    backPier.position.set(px, podiumH + towerH / 2, -depth / 2 - 0.05);
    backPier.castShadow = true;
    group.add(backPier);
  });

  // Penthouse recessed glazed crown + overhanging parapet + planted green roof
  const crownY = podiumH + towerH + 0.18;
  const crownShape = createRoundedRectShape(width - 1.1, depth - 1.1, 0.7);
  const crownGeo = new THREE.ExtrudeGeometry(crownShape, {
    depth: 1.05,
    bevelEnabled: false,
    curveSegments: 10,
  });
  crownGeo.rotateX(-Math.PI / 2);
  const crown = new THREE.Mesh(crownGeo, materials.glass);
  crown.position.y = crownY;
  group.add(crown);

  const capShape = createRoundedRectShape(width + 0.2, depth + 0.2, 1.15);
  const capGeo = new THREE.ExtrudeGeometry(capShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 12,
  });
  capGeo.rotateX(-Math.PI / 2);
  const cap = new THREE.Mesh(capGeo, materials.ivoryConcrete);
  cap.position.y = crownY + 1.02;
  group.add(cap);

  // Planted green rooftop garden bed (signature aerial view detail from PDF 2)
  const gardenShape = createRoundedRectShape(width - 0.7, depth - 0.7, 0.8);
  const gardenGeo = new THREE.ExtrudeGeometry(gardenShape, {
    depth: 0.16,
    bevelEnabled: false,
    curveSegments: 10,
  });
  gardenGeo.rotateX(-Math.PI / 2);
  const garden = new THREE.Mesh(gardenGeo, materials.greenery);
  garden.position.y = crownY + 1.24;
  group.add(garden);

  // Sculptural double-height curved glazed retail podium at street level
  const podiumGlassShape = createRoundedRectShape(width + 0.35, depth + 0.35, 1.45);
  const podiumGlassGeo = new THREE.ExtrudeGeometry(podiumGlassShape, {
    depth: podiumH - 0.22,
    bevelEnabled: false,
    curveSegments: 14,
  });
  podiumGlassGeo.rotateX(-Math.PI / 2);
  const podiumGlass = new THREE.Mesh(podiumGlassGeo, materials.glass);
  podiumGlass.position.y = 0.05;
  group.add(podiumGlass);

  // Sculptural cantilevered white curved podium canopy
  const canopyShape = createRoundedRectShape(width + 1.5, depth + 1.5, 1.85);
  const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
    curveSegments: 16,
  });
  canopyGeo.rotateX(-Math.PI / 2);
  const canopy = new THREE.Mesh(canopyGeo, materials.ivoryConcrete);
  canopy.position.y = podiumH - 0.22;
  canopy.castShadow = true;
  canopy.receiveShadow = true;
  group.add(canopy);

  // Subtle champagne bronze trim under canopy
  const trimGeo = new THREE.ExtrudeGeometry(
    createRoundedRectShape(width + 1.38, depth + 1.38, 1.78),
    { depth: 0.05, bevelEnabled: false, curveSegments: 14 }
  );
  trimGeo.rotateX(-Math.PI / 2);
  const trim = new THREE.Mesh(trimGeo, materials.bronze);
  trim.position.y = podiumH - 0.27;
  group.add(trim);

  return group;
}

export const Hero3DScene: React.FC = () => {
  const { t } = useLanguage();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const presetRef = useRef<PresetConfig>(CAMERA_PRESETS.facade);
  const activePresetStateRef = useRef<CameraPresetKey>('facade');
  const userInteractingRef = useRef(false);
  const scrollProgressRef = useRef(0);

  const [activePreset, setActivePreset] = useState<CameraPresetKey>('facade');
  const [controlsVisible, setControlsVisible] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const selectPreset = (key: CameraPresetKey) => {
    setActivePreset(key);
    activePresetStateRef.current = key;
    presetRef.current = CAMERA_PRESETS[key];
    userInteractingRef.current = false;
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') {
        setControlsVisible((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const heroH = Math.max(window.innerHeight, 650);
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / heroH));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const gpuStr = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(gpuStr);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGl ? 1 : 2));
    renderer.setSize(mountEl.clientWidth, mountEl.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountEl.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080808);
    scene.fog = new THREE.FogExp2(0x080808, 0.014);

    // Subtle luxury PMREM reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.42;

    const camera = new THREE.PerspectiveCamera(
      38,
      mountEl.clientWidth / Math.max(1, mountEl.clientHeight),
      0.2,
      200
    );
    camera.position.set(...CAMERA_PRESETS.facade.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false; // Keep page scroll smooth
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.target.set(...CAMERA_PRESETS.facade.target);

    const onStartInteract = () => {
      userInteractingRef.current = true;
    };
    controls.addEventListener('start', onStartInteract);

    // Lighting — Cinematic dark atmosphere + warm champagne gold architectural key
    const hemi = new THREE.HemisphereLight(0x8899bb, 0x1a1510, 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xf3d49b, 2.35);
    keyLight.position.set(22, 34, 18);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 90;
      keyLight.shadow.camera.left = -28;
      keyLight.shadow.camera.right = 28;
      keyLight.shadow.camera.top = 28;
      keyLight.shadow.camera.bottom = -28;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4b638a, 1.15);
    rimLight.position.set(-24, 18, -16);
    scene.add(rimLight);

    // Warm champagne podium glow lights
    const podiumGlow1 = new THREE.PointLight(0xe5b869, 14, 24, 1.6);
    podiumGlow1.position.set(0, 2.4, 7.2);
    scene.add(podiumGlow1);

    const podiumGlow2 = new THREE.PointLight(0xd9ab5b, 11, 22, 1.6);
    podiumGlow2.position.set(-7.5, 2.4, -2.5);
    scene.add(podiumGlow2);

    const podiumGlow3 = new THREE.PointLight(0xd9ab5b, 11, 22, 1.6);
    podiumGlow3.position.set(7.5, 2.4, -2.5);
    scene.add(podiumGlow3);

    // Shared materials faithfully reflecting PDF 2 palette & luxury twilight mood
    const facadeTex = createLitFacadeTexture();
    const materials = {
      ivoryConcrete: new THREE.MeshStandardMaterial({
        color: 0xe9e1d4,
        roughness: 0.42,
        metalness: 0.06,
      }),
      travertine: new THREE.MeshStandardMaterial({
        color: 0xcabca6,
        roughness: 0.56,
        metalness: 0.04,
      }),
      glass: new THREE.MeshStandardMaterial({
        map: facadeTex,
        emissiveMap: facadeTex,
        emissive: new THREE.Color(0xdba858),
        emissiveIntensity: 0.72,
        roughness: 0.14,
        metalness: 0.78,
      }),
      balustrade: new THREE.MeshPhysicalMaterial({
        color: 0x3b4e63,
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.48,
      }),
      bronze: new THREE.MeshStandardMaterial({
        color: 0xc9a15b,
        roughness: 0.28,
        metalness: 0.86,
      }),
      greenery: new THREE.MeshStandardMaterial({
        color: 0x2a4532,
        roughness: 0.85,
        metalness: 0.02,
      }),
    };

    // Ground basalt promenade & dark architectural plinth
    const groundGeo = new THREE.CircleGeometry(78, 64);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x101012,
      roughness: 0.62,
      metalness: 0.18,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    scene.add(ground);

    // Subtle concentric champagne-gold architectural site datum rings on plaza
    const ringGeo = new THREE.RingGeometry(15.2, 15.32, 96);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc9a15b,
      transparent: true,
      opacity: 0.25,
    });
    const datumRing = new THREE.Mesh(ringGeo, ringMat);
    datumRing.position.y = 0.03;
    scene.add(datumRing);

    // Master Complex Group (PDF 2 U-shaped perimeter courtyard composition)
    const complex = new THREE.Group();
    scene.add(complex);

    // 1. Front-Right Signature Corner Landmark Tower (16 floors)
    const towerFrontRight = buildAvenueTower(6.2, 5.4, 16, materials);
    towerFrontRight.position.set(5.4, 0, 2.8);
    complex.add(towerFrontRight);

    // 2. Front-Left Landmark Tower (15 floors)
    const towerFrontLeft = buildAvenueTower(5.8, 5.2, 15, materials);
    towerFrontLeft.position.set(-5.8, 0, 2.5);
    complex.add(towerFrontLeft);

    // 3. Central Rear Crown Tower (18 floors) anchoring the U-courtyard
    const towerRearCenter = buildAvenueTower(9.2, 5.0, 18, materials);
    towerRearCenter.position.set(-0.2, 0, -7.2);
    complex.add(towerRearCenter);

    // 4. Flanking Mid-Wing Towers completing the perimeter quarter
    const towerWestWing = buildAvenueTower(4.8, 6.2, 14, materials);
    towerWestWing.position.set(-8.2, 0, -4.4);
    complex.add(towerWestWing);

    const towerEastWing = buildAvenueTower(4.8, 6.2, 14, materials);
    towerEastWing.position.set(8.0, 0, -4.2);
    complex.add(towerEastWing);

    // White Sculptural Pedestrian Colonnade Walkway connecting front towers (PDF 2 page 6)
    const colonnadeRoofGeo = new THREE.BoxGeometry(6.2, 0.22, 1.5);
    const colonnadeRoof = new THREE.Mesh(colonnadeRoofGeo, materials.ivoryConcrete);
    colonnadeRoof.position.set(-0.2, 1.9, 5.4);
    colonnadeRoof.castShadow = true;
    complex.add(colonnadeRoof);

    const colGeo = new THREE.CylinderGeometry(0.09, 0.11, 1.85, 10);
    for (let i = -2; i <= 2; i++) {
      const col = new THREE.Mesh(colGeo, materials.ivoryConcrete);
      col.position.set(-0.2 + i * 1.35, 0.92, 5.95);
      complex.add(col);
      const colBack = new THREE.Mesh(colGeo, materials.ivoryConcrete);
      colBack.position.set(-0.2 + i * 1.35, 0.92, 4.85);
      complex.add(colBack);
    }

    // Central Car-Free Landscaped Park Courtyard + Reflecting Pool
    const parkLawnGeo = new THREE.CylinderGeometry(4.9, 5.1, 0.12, 32);
    const parkLawn = new THREE.Mesh(parkLawnGeo, materials.greenery);
    parkLawn.position.set(-0.1, 0.06, -1.6);
    parkLawn.receiveShadow = true;
    complex.add(parkLawn);

    const poolGeo = new THREE.BoxGeometry(2.8, 0.15, 4.2);
    const poolMat = new THREE.MeshStandardMaterial({
      color: 0x0c1b26,
      roughness: 0.06,
      metalness: 0.88,
    });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.position.set(-0.1, 0.09, -1.5);
    complex.add(pool);

    // Stylized architectural park trees (Instanced-like simple low-poly canopies)
    const treeTrunkGeo = new THREE.CylinderGeometry(0.06, 0.09, 0.65, 6);
    const treeCanopyGeo = new THREE.IcosahedronGeometry(0.58, 1);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x2c241d, roughness: 0.9 });
    const treeCoords: Array<[number, number, number]> = [
      [-2.8, 0, -2.6],
      [-3.1, 0, 0.2],
      [2.6, 0, -2.5],
      [2.8, 0, 0.4],
      [-0.2, 0, -4.2],
      [-9.8, 0, 6.2],
      [9.8, 0, 6.4],
      [1.8, 0, 7.6],
      [-2.2, 0, 7.5],
    ];
    treeCoords.forEach(([tx, ty, tz]) => {
      const trunk = new THREE.Mesh(treeTrunkGeo, trunkMat);
      trunk.position.set(tx, ty + 0.34, tz);
      complex.add(trunk);
      const canopy = new THREE.Mesh(treeCanopyGeo, materials.greenery);
      canopy.position.set(tx, ty + 0.96, tz);
      canopy.scale.set(1, 1.15, 1);
      complex.add(canopy);
    });

    // Subtle floating champagne-gold architectural dust/light motes
    const moteCount = isSoftwareGl ? 60 : 140;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 8 + Math.random() * 19;
      motePositions[i * 3] = Math.cos(angle) * radius;
      motePositions[i * 3 + 1] = 1 + Math.random() * 20;
      motePositions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xe6c78b,
      size: 0.14,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Pre-allocated animation vectors (zero per-frame heap churn)
    const desiredPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();
    const clock = new THREE.Clock();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let disposed = false;

    const handleResize = () => {
      if (!mountEl || disposed) return;
      const w = mountEl.clientWidth;
      const h = Math.max(1, mountEl.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const renderFrame = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        motes.rotation.y = elapsed * 0.018;
      }

      if (!userInteractingRef.current) {
        const base = presetRef.current;
        const sp = scrollProgressRef.current;
        const sway = reducedMotion ? 0 : Math.sin(elapsed * 0.22) * 1.4;

        // Scroll-driven cinematic camera arc: gently lowers, sweeps inward, and highlights curved facade
        desiredPos.set(
          base.pos[0] + sway - sp * 4.5,
          base.pos[1] - sp * 2.8,
          base.pos[2] - sp * 4.2
        );
        desiredTarget.set(
          base.target[0] + sp * 0.8,
          base.target[1] + sp * 1.4,
          base.target[2]
        );

        const lambda = 2.8;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.z, lambda, dt);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, desiredTarget.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, desiredTarget.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, desiredTarget.z, lambda, dt);
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        animId = window.setTimeout(() => {
          if (!disposed) requestAnimationFrame(renderFrame);
        }, 32) as unknown as number;
      } else {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    animId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      clearTimeout(animId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onStartInteract);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      facadeTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mountEl) {
        mountEl.removeChild(renderer.domElement);
      }
    };
  }, []);

  const presetLabels: Array<{ key: CameraPresetKey; label: string }> = [
    { key: 'facade', label: t.hero.camFacade },
    { key: 'aerial', label: t.hero.camAerial },
    { key: 'podium', label: t.hero.camPodium },
    { key: 'courtyard', label: t.hero.camCourtyard },
  ];

  return (
    <div className="absolute inset-0 bg-[#080808] overflow-hidden">
      {webglFailed ? (
        <img
          src={BRAND_IMAGES.twilightFacade}
          alt="Avenue Residence architectural twilight facade"
          className="w-full h-full object-cover opacity-85 scale-105"
        />
      ) : (
        <div
          ref={mountRef}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D Avenue Residence architectural complex"
        />
      )}

      {/* Subtle architectural edge vignette so hero typography maintains crisp legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/45 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/55" />

      {/* Collapsible bottom-right 3D architectural camera dock (opaque obsidian, zero backdrop-blur) */}
      {!webglFailed && (
        <div className="absolute bottom-6 right-5 sm:right-10 z-20 flex flex-col items-end gap-2">
          {controlsVisible ? (
            <div className="bg-[#0C0C0C] border border-[#C9A15B]/30 px-3 py-2 flex flex-wrap items-center gap-1.5 shadow-2xl">
              <span className="hidden md:inline-block text-[10px] uppercase tracking-[0.18em] text-[#9E988E] pr-2 mr-1 border-r border-[#C9A15B]/20">
                {t.hero.dragHint}
              </span>
              {presetLabels.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => selectPreset(item.key)}
                  className={`px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePreset === item.key
                      ? 'bg-[#C9A15B] text-[#080808] font-medium'
                      : 'text-[#F1E9DC]/80 hover:text-[#C9A15B]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => selectPreset(activePresetStateRef.current)}
                title={t.hero.camReset}
                className="p-1.5 text-[#9E988E] hover:text-[#C9A15B] transition-colors cursor-pointer"
                aria-label={t.hero.camReset}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setControlsVisible(false)}
                title={t.hero.hideControls}
                className="p-1.5 text-[#9E988E] hover:text-[#F1E9DC] transition-colors cursor-pointer border-l border-[#C9A15B]/20 pl-2"
                aria-label={t.hero.hideControls}
              >
                <EyeOff className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setControlsVisible(true)}
              className="bg-[#0C0C0C] border border-[#C9A15B]/35 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-[#C9A15B] hover:bg-[#151515] inline-flex items-center gap-2 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              {t.hero.showControls}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
