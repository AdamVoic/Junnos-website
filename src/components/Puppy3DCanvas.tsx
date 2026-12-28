import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CoatTypeId } from '../data/businessData';

interface Puppy3DCanvasProps {
  coatType: CoatTypeId;
  resetSignal: number;
  reducedMotion: boolean;
  isVisible: boolean;
  onWebGLUnavailable: (reason: string) => void;
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(2.45, 1.85, 3.25);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.72, 0);

const COAT_CONFIG: Record<
  CoatTypeId,
  {
    mainColor: number;
    accentColor: number;
    muzzleColor: number;
    earColor: number;
    bodyScale: THREE.Vector3;
    headScale: number;
    earScale: THREE.Vector3;
    earYOffset: number;
    tailScale: number;
    tailCurlZ: number;
    ruffScale: number;
    longFringeScale: number;
    densePuffScale: number;
    roughness: number;
    bumpScale: number;
    sheen: number;
  }
> = {
  short: {
    mainColor: 0xdec4a6,
    accentColor: 0xc8a986,
    muzzleColor: 0xf4eadb,
    earColor: 0xc9a681,
    bodyScale: new THREE.Vector3(0.95, 0.94, 0.96),
    headScale: 0.96,
    earScale: new THREE.Vector3(0.9, 0.76, 0.9),
    earYOffset: 0.04,
    tailScale: 0.85,
    tailCurlZ: 0.12,
    ruffScale: 0.001,
    longFringeScale: 0.001,
    densePuffScale: 0.001,
    roughness: 0.88,
    bumpScale: 0.014,
    sheen: 0.18,
  },
  long: {
    mainColor: 0xcf9f72,
    accentColor: 0xb78458,
    muzzleColor: 0xf3e4d0,
    earColor: 0xb8865b,
    bodyScale: new THREE.Vector3(1.02, 1.0, 1.04),
    headScale: 1.0,
    earScale: new THREE.Vector3(1.08, 1.38, 1.02),
    earYOffset: -0.09,
    tailScale: 1.24,
    tailCurlZ: 0.25,
    ruffScale: 0.88,
    longFringeScale: 1.0,
    densePuffScale: 0.001,
    roughness: 0.74,
    bumpScale: 0.032,
    sheen: 0.52,
  },
  dense: {
    mainColor: 0xc6af98,
    accentColor: 0xaa9179,
    muzzleColor: 0xf1e7da,
    earColor: 0xad937a,
    bodyScale: new THREE.Vector3(1.16, 1.08, 1.12),
    headScale: 1.08,
    earScale: new THREE.Vector3(1.22, 0.92, 1.18),
    earYOffset: 0.02,
    tailScale: 1.18,
    tailCurlZ: 0.42,
    ruffScale: 1.28,
    longFringeScale: 0.001,
    densePuffScale: 1.0,
    roughness: 0.96,
    bumpScale: 0.055,
    sheen: 0.65,
  },
};

function detectSoftwareGl(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

function createFurTextures(): {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;
  cCtx.fillStyle = '#F5EFE6';
  cCtx.fillRect(0, 0, size, size);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle deterministic pseudo-random brush strokes for plush tactile fur
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 2600; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 5 + rand() * 14;
    const angle = (rand() - 0.5) * 0.45 + Math.PI * 0.5;
    const shade = 225 + Math.floor(rand() * 30);
    const bVal = 95 + Math.floor(rand() * 90);

    cCtx.strokeStyle = `rgba(${shade}, ${shade - 8}, ${shade - 16}, 0.28)`;
    cCtx.lineWidth = 1.2 + rand() * 1.4;
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    cCtx.stroke();

    bCtx.strokeStyle = `rgb(${bVal}, ${bVal}, ${bVal})`;
    bCtx.lineWidth = 1.4;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    bCtx.stroke();
  }

  const albedo = new THREE.CanvasTexture(colorCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = THREE.RepeatWrapping;
  albedo.wrapT = THREE.RepeatWrapping;
  albedo.repeat.set(2, 2);

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(2, 2);

  return { albedo, bump };
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.48,
  );
  grad.addColorStop(0, 'rgba(48, 45, 41, 0.36)');
  grad.addColorStop(0.55, 'rgba(48, 45, 41, 0.14)');
  grad.addColorStop(1, 'rgba(48, 45, 41, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Puppy3DCanvas({
  coatType,
  resetSignal,
  reducedMotion,
  isVisible,
  onWebGLUnavailable,
}: Puppy3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const coatRef = useRef<CoatTypeId>(coatType);
  const reducedMotionRef = useRef<boolean>(reducedMotion);
  const isVisibleRef = useRef<boolean>(isVisible);
  const resetPendingRef = useRef<boolean>(false);
  const onUnavailableRef = useRef(onWebGLUnavailable);
  const wakeRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    coatRef.current = coatType;
    wakeRenderRef.current?.();
  }, [coatType]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
    wakeRenderRef.current?.();
  }, [reducedMotion]);

  useEffect(() => {
    isVisibleRef.current = isVisible;
    if (isVisible) {
      wakeRenderRef.current?.();
    }
  }, [isVisible]);

  useEffect(() => {
    if (resetSignal > 0) {
      resetPendingRef.current = true;
      wakeRenderRef.current?.();
    }
  }, [resetSignal]);

  useEffect(() => {
    onUnavailableRef.current = onWebGLUnavailable;
  }, [onWebGLUnavailable]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const probe = detectSoftwareGl();
    if (!probe.supported) {
      onUnavailableRef.current('Šioje naršyklėje WebGL nepalaikomas — rodoma statinė iliustracija.');
      return;
    }

    const { isSoftwareGl } = probe;
    const isNarrowMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: isNarrowMobile ? 'low-power' : 'high-performance',
        alpha: false,
      });
    } catch {
      onUnavailableRef.current('Nepavyko sukurti 3D vaizdo — rodoma statinė iliustracija.');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    const maxDpr = isNarrowMobile ? 1.5 : 2;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interaktyvus 3D stilizuoto šuniuko modelis ant apvalios platformos',
    );
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf3ece0);
    scene.fog = new THREE.Fog(0xf3ece0, 6.2, 13.5);

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 420;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.copy(DEFAULT_CAMERA_POS);
    renderer.setSize(width, height, false);

    // Studio environment reflections (procedural, zero external dependencies)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Warm / cool balanced 3-point studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0xcbc0ae, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.9);
    keyLight.position.set(3.8, 5.2, 4.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -2.2;
      keyLight.shadow.camera.right = 2.2;
      keyLight.shadow.camera.top = 2.2;
      keyLight.shadow.camera.bottom = -2.2;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
      keyLight.shadow.radius = 4;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9e5d7, 0.9);
    rimLight.position.set(-3.4, 2.8, -3.2);
    scene.add(rimLight);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.2;
    controls.maxDistance = 5.4;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.update();

    const disposables: Array<{ dispose: () => void }> = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposables.push(m);
      return m;
    };

    const furTex = createFurTextures();
    const shadowTex = createContactShadowTexture();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    furTex.albedo.anisotropy = maxAniso;
    furTex.bump.anisotropy = maxAniso;
    disposables.push(furTex.albedo, furTex.bump, shadowTex);

    // --- Pedestal Platform ---
    const platformGroup = new THREE.Group();
    const platformTopY = 0.14;

    const pedestalProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.36, 0),
      new THREE.Vector2(1.42, 0.03),
      new THREE.Vector2(1.42, 0.08),
      new THREE.Vector2(1.34, 0.12),
      new THREE.Vector2(1.22, platformTopY),
      new THREE.Vector2(0, platformTopY),
    ];
    const pedestalGeo = trackGeo(new THREE.LatheGeometry(pedestalProfile, 48));
    const pedestalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe9e1d3,
        roughness: 0.78,
        metalness: 0.0,
      }),
    );
    const pedestalMesh = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestalMesh.receiveShadow = true;
    pedestalMesh.castShadow = true;
    platformGroup.add(pedestalMesh);

    // Sage trim ring around pedestal edge
    const trimGeo = trackGeo(new THREE.TorusGeometry(1.385, 0.022, 12, 64));
    const trimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x879c86,
        roughness: 0.56,
        metalness: 0.04,
      }),
    );
    const trimMesh = new THREE.Mesh(trimGeo, trimMat);
    trimMesh.rotation.x = Math.PI / 2;
    trimMesh.position.y = 0.095;
    trimMesh.receiveShadow = true;
    platformGroup.add(trimMesh);

    // Subtle soft tabletop floor plane
    const groundShadowGeo = trackGeo(new THREE.PlaneGeometry(3.8, 3.8));
    const groundShadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      }),
    );
    const groundShadow = new THREE.Mesh(groundShadowGeo, groundShadowMat);
    groundShadow.rotation.x = -Math.PI / 2;
    groundShadow.position.y = 0.002;
    platformGroup.add(groundShadow);

    // Soft contact shadow directly under puppy paws
    const pawShadowGeo = trackGeo(new THREE.PlaneGeometry(1.65, 1.9));
    const pawShadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      }),
    );
    const pawShadow = new THREE.Mesh(pawShadowGeo, pawShadowMat);
    pawShadow.rotation.x = -Math.PI / 2;
    pawShadow.position.set(0, platformTopY + 0.004, 0.04);
    platformGroup.add(pawShadow);

    // Tiny salon stoneware bottle prop grounded on pedestal edge
    const bottleProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.11, 0),
      new THREE.Vector2(0.115, 0.02),
      new THREE.Vector2(0.115, 0.24),
      new THREE.Vector2(0.08, 0.31),
      new THREE.Vector2(0.042, 0.34),
      new THREE.Vector2(0.042, 0.39),
      new THREE.Vector2(0, 0.39),
    ];
    const bottleGeo = trackGeo(new THREE.LatheGeometry(bottleProfile, 28));
    const bottleMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xb76e54,
        roughness: 0.38,
        metalness: 0.0,
        clearcoat: 0.25,
        clearcoatRoughness: 0.35,
      }),
    );
    const bottleMesh = new THREE.Mesh(bottleGeo, bottleMat);
    bottleMesh.position.set(-0.78, platformTopY, -0.52);
    bottleMesh.castShadow = true;
    bottleMesh.receiveShadow = true;
    platformGroup.add(bottleMesh);

    const capGeo = trackGeo(new THREE.CylinderGeometry(0.046, 0.046, 0.06, 20));
    const capMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd4b692,
        roughness: 0.72,
        metalness: 0.0,
      }),
    );
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.position.set(-0.78, platformTopY + 0.405, -0.52);
    capMesh.castShadow = true;
    platformGroup.add(capMesh);

    scene.add(platformGroup);

    // --- Shared Puppy Materials ---
    const furMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: COAT_CONFIG[coatRef.current].mainColor,
        map: furTex.albedo,
        bumpMap: furTex.bump,
        bumpScale: COAT_CONFIG[coatRef.current].bumpScale,
        roughness: COAT_CONFIG[coatRef.current].roughness,
        metalness: 0.0,
        sheen: COAT_CONFIG[coatRef.current].sheen,
        sheenRoughness: 0.75,
        sheenColor: new THREE.Color(0xfff5e8),
      }),
    );
    const earMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: COAT_CONFIG[coatRef.current].earColor,
        map: furTex.albedo,
        bumpMap: furTex.bump,
        bumpScale: COAT_CONFIG[coatRef.current].bumpScale * 1.1,
        roughness: COAT_CONFIG[coatRef.current].roughness,
        metalness: 0.0,
        sheen: COAT_CONFIG[coatRef.current].sheen,
        sheenRoughness: 0.75,
        sheenColor: new THREE.Color(0xfff5e8),
      }),
    );
    const accentFurMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: COAT_CONFIG[coatRef.current].accentColor,
        map: furTex.albedo,
        bumpMap: furTex.bump,
        bumpScale: COAT_CONFIG[coatRef.current].bumpScale,
        roughness: COAT_CONFIG[coatRef.current].roughness,
        metalness: 0.0,
        sheen: COAT_CONFIG[coatRef.current].sheen,
        sheenRoughness: 0.78,
        sheenColor: new THREE.Color(0xfff3e4),
      }),
    );
    const muzzleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: COAT_CONFIG[coatRef.current].muzzleColor,
        map: furTex.albedo,
        roughness: 0.82,
        metalness: 0.0,
      }),
    );
    const noseMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x2a2420,
        roughness: 0.22,
        metalness: 0.05,
        clearcoat: 0.9,
        clearcoatRoughness: 0.16,
      }),
    );
    const eyeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x1b1715,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
      }),
    );
    const eyeCatchMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
    );
    const collarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x5c725b,
        roughness: 0.82,
        metalness: 0.02,
      }),
    );
    const brassTagMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc98b5b,
        roughness: 0.24,
        metalness: 0.88,
        clearcoat: 0.2,
      }),
    );
    const padMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x52453d,
        roughness: 0.72,
        metalness: 0.0,
      }),
    );

    // --- Stylized Composite Puppy Group (bottom-center flush on platformTopY) ---
    const puppyRoot = new THREE.Group();
    puppyRoot.position.y = platformTopY;
    scene.add(puppyRoot);

    // Torso group
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.56, -0.02);
    puppyRoot.add(torsoGroup);

    const torsoGeo = trackGeo(new THREE.CapsuleGeometry(0.32, 0.48, 12, 24));
    const torsoMesh = new THREE.Mesh(torsoGeo, furMat);
    torsoMesh.rotation.x = Math.PI * 0.48;
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    torsoGroup.add(torsoMesh);

    const chestGeo = trackGeo(new THREE.SphereGeometry(0.3, 24, 20));
    const chestMesh = new THREE.Mesh(chestGeo, furMat);
    chestMesh.position.set(0, 0.05, 0.28);
    chestMesh.scale.set(0.96, 1.05, 0.92);
    chestMesh.castShadow = true;
    chestMesh.receiveShadow = true;
    torsoGroup.add(chestMesh);

    const rumpGeo = trackGeo(new THREE.SphereGeometry(0.31, 24, 20));
    const rumpMesh = new THREE.Mesh(rumpGeo, furMat);
    rumpMesh.position.set(0, -0.02, -0.32);
    rumpMesh.scale.set(0.98, 0.96, 0.96);
    rumpMesh.castShadow = true;
    rumpMesh.receiveShadow = true;
    torsoGroup.add(rumpMesh);

    // Neck bridge
    const neckGeo = trackGeo(new THREE.CylinderGeometry(0.19, 0.24, 0.26, 20));
    const neckMesh = new THREE.Mesh(neckGeo, furMat);
    neckMesh.position.set(0, 0.78, 0.28);
    neckMesh.rotation.x = 0.26;
    neckMesh.castShadow = true;
    puppyRoot.add(neckMesh);

    // Collar + brass tag
    const collarGeo = trackGeo(new THREE.TorusGeometry(0.225, 0.036, 12, 32));
    const collarMesh = new THREE.Mesh(collarGeo, collarMat);
    collarMesh.position.set(0, 0.79, 0.29);
    collarMesh.rotation.x = Math.PI / 2 + 0.34;
    collarMesh.castShadow = true;
    puppyRoot.add(collarMesh);

    const tagGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 0.016, 24));
    const tagMesh = new THREE.Mesh(tagGeo, brassTagMat);
    tagMesh.position.set(0, 0.67, 0.515);
    tagMesh.rotation.x = Math.PI / 2 - 0.15;
    tagMesh.castShadow = true;
    puppyRoot.add(tagMesh);

    // Fluffy chest ruff (visible for long & dense coat types)
    const ruffGroup = new THREE.Group();
    ruffGroup.position.set(0, 0.66, 0.38);
    puppyRoot.add(ruffGroup);

    const puffGeo = trackGeo(new THREE.SphereGeometry(0.16, 18, 14));
    const ruffOffsets: Array<[number, number, number, number]> = [
      [0, 0.02, 0.09, 1.05],
      [-0.14, 0.04, 0.03, 0.92],
      [0.14, 0.04, 0.03, 0.92],
      [-0.22, 0.07, -0.09, 0.85],
      [0.22, 0.07, -0.09, 0.85],
      [0, -0.08, 0.08, 0.95],
      [0, 0.12, -0.22, 0.95],
    ];
    ruffOffsets.forEach(([x, y, z, s]) => {
      const m = new THREE.Mesh(puffGeo, muzzleMat);
      m.position.set(x, y, z);
      m.scale.setScalar(s);
      m.castShadow = true;
      m.receiveShadow = true;
      ruffGroup.add(m);
    });

    // Dense coat extra volume puffs (visible for dense coat type)
    const densePuffGroup = new THREE.Group();
    densePuffGroup.position.set(0, 0.56, -0.02);
    puppyRoot.add(densePuffGroup);

    const denseOffsets: Array<[number, number, number, number, number, number]> = [
      [-0.26, 0.14, 0.12, 1.25, 1.05, 1.2],
      [0.26, 0.14, 0.12, 1.25, 1.05, 1.2],
      [-0.25, 0.1, -0.22, 1.15, 1.0, 1.2],
      [0.25, 0.1, -0.22, 1.15, 1.0, 1.2],
      [0, 0.24, -0.08, 1.35, 0.85, 1.45],
      [0, 0.22, -0.34, 1.2, 0.9, 1.1],
    ];
    denseOffsets.forEach(([x, y, z, sx, sy, sz]) => {
      const m = new THREE.Mesh(puffGeo, furMat);
      m.position.set(x, y, z);
      m.scale.set(sx, sy, sz);
      m.castShadow = true;
      m.receiveShadow = true;
      densePuffGroup.add(m);
    });

    // --- 4 Grounded Legs & Sculpted Paws ---
    const legSpecs: Array<[number, number, boolean]> = [
      [-0.19, 0.25, true], // front left
      [0.19, 0.25, true],  // front right
      [-0.21, -0.32, false], // back left
      [0.21, -0.32, false],  // back right
    ];
    const legGeo = trackGeo(new THREE.CapsuleGeometry(0.092, 0.34, 8, 16));
    const pawGeo = trackGeo(new THREE.SphereGeometry(0.105, 16, 12));
    const toeGeo = trackGeo(new THREE.SphereGeometry(0.04, 10, 8));
    const legFringeGroup = new THREE.Group();
    puppyRoot.add(legFringeGroup);
    const fringeGeo = trackGeo(new THREE.ConeGeometry(0.09, 0.26, 14));

    legSpecs.forEach(([lx, lz, isFront]) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(lx, 0, lz);
      puppyRoot.add(legGroup);

      const leg = new THREE.Mesh(legGeo, furMat);
      leg.position.y = 0.27;
      leg.castShadow = true;
      leg.receiveShadow = true;
      legGroup.add(leg);

      if (!isFront) {
        // Thigh roundness
        const thighGeo = trackGeo(new THREE.SphereGeometry(0.15, 16, 14));
        const thigh = new THREE.Mesh(thighGeo, furMat);
        thigh.position.set(0, 0.42, -0.02);
        thigh.scale.set(0.88, 1.12, 1.05);
        thigh.castShadow = true;
        legGroup.add(thigh);
      }

      const paw = new THREE.Mesh(pawGeo, muzzleMat);
      paw.position.set(0, 0.068, 0.055);
      paw.scale.set(1.0, 0.65, 1.24);
      paw.castShadow = true;
      paw.receiveShadow = true;
      legGroup.add(paw);

      // Subtle paw toes
      [-0.048, 0, 0.048].forEach((tx) => {
        const toe = new THREE.Mesh(toeGeo, padMat);
        toe.position.set(tx, 0.032, 0.145);
        toe.scale.set(0.95, 0.72, 1.15);
        legGroup.add(toe);
      });

      // Feathered leg fringe for long coat style
      const fringe = new THREE.Mesh(fringeGeo, accentFurMat);
      fringe.position.set(lx * 1.08, 0.23, lz - 0.08);
      fringe.rotation.x = Math.PI + 0.18;
      fringe.scale.set(0.9, 1.0, 0.65);
      fringe.castShadow = true;
      legFringeGroup.add(fringe);
    });

    // --- Head Group ---
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.99, 0.36);
    puppyRoot.add(headPivot);

    const skullGeo = trackGeo(new THREE.SphereGeometry(0.31, 32, 24));
    const skullMesh = new THREE.Mesh(skullGeo, furMat);
    skullMesh.scale.set(1.06, 0.96, 1.02);
    skullMesh.castShadow = true;
    skullMesh.receiveShadow = true;
    headPivot.add(skullMesh);

    // Cheek tufts for softer editorial silhouette
    const cheekGeo = trackGeo(new THREE.SphereGeometry(0.16, 18, 14));
    [-0.22, 0.22].forEach((cx) => {
      const cheek = new THREE.Mesh(cheekGeo, muzzleMat);
      cheek.position.set(cx, -0.05, 0.12);
      cheek.scale.set(0.95, 0.85, 0.88);
      cheek.castShadow = true;
      headPivot.add(cheek);
    });

    // Forehead tuft
    const tuftGeo = trackGeo(new THREE.SphereGeometry(0.11, 14, 12));
    const tuftMesh = new THREE.Mesh(tuftGeo, accentFurMat);
    tuftMesh.position.set(0, 0.25, 0.08);
    tuftMesh.scale.set(1.15, 0.72, 1.1);
    tuftMesh.castShadow = true;
    headPivot.add(tuftMesh);

    // Snout / Muzzle
    const muzzleGeo = trackGeo(new THREE.SphereGeometry(0.155, 24, 18));
    const muzzleMesh = new THREE.Mesh(muzzleGeo, muzzleMat);
    muzzleMesh.position.set(0, -0.06, 0.29);
    muzzleMesh.scale.set(1.12, 0.82, 1.15);
    muzzleMesh.castShadow = true;
    headPivot.add(muzzleMesh);

    // Glossy Nose
    const noseGeo = trackGeo(new THREE.SphereGeometry(0.062, 18, 14));
    const noseMesh = new THREE.Mesh(noseGeo, noseMat);
    noseMesh.position.set(0, -0.005, 0.445);
    noseMesh.scale.set(1.25, 0.82, 0.9);
    headPivot.add(noseMesh);

    // Gentle smiling mouth curve
    const smileCurveLeft = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.055, 0.43),
      new THREE.Vector3(-0.035, -0.105, 0.415),
      new THREE.Vector3(-0.082, -0.088, 0.382),
    ]);
    const smileCurveRight = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.055, 0.43),
      new THREE.Vector3(0.035, -0.105, 0.415),
      new THREE.Vector3(0.082, -0.088, 0.382),
    ]);
    const smileGeoL = trackGeo(new THREE.TubeGeometry(smileCurveLeft, 12, 0.009, 8, false));
    const smileGeoR = trackGeo(new THREE.TubeGeometry(smileCurveRight, 12, 0.009, 8, false));
    headPivot.add(new THREE.Mesh(smileGeoL, noseMat));
    headPivot.add(new THREE.Mesh(smileGeoR, noseMat));

    // Eyes with crisp studio catchlights
    const eyeGeo = trackGeo(new THREE.SphereGeometry(0.044, 18, 14));
    const catchGeo = trackGeo(new THREE.SphereGeometry(0.012, 10, 8));
    [-0.12, 0.12].forEach((ex) => {
      const eye = new THREE.Mesh(eyeGeo, eyeMat);
      eye.position.set(ex, 0.068, 0.275);
      headPivot.add(eye);

      const catchLight = new THREE.Mesh(catchGeo, eyeCatchMat);
      catchLight.position.set(ex + 0.014, 0.084, 0.312);
      headPivot.add(catchLight);
    });

    // Subtle soft eyebrows
    const browGeo = trackGeo(new THREE.CapsuleGeometry(0.02, 0.055, 6, 10));
    [-0.12, 0.12].forEach((bx, idx) => {
      const brow = new THREE.Mesh(browGeo, accentFurMat);
      brow.position.set(bx, 0.148, 0.265);
      brow.rotation.z = Math.PI / 2 + (idx === 0 ? 0.18 : -0.18);
      headPivot.add(brow);
    });

    // --- Separately Pivoted Ears ---
    const earGeo = trackGeo(new THREE.CapsuleGeometry(0.09, 0.26, 10, 16));
    const earLeftPivot = new THREE.Group();
    earLeftPivot.position.set(-0.27, 0.13, 0.0);
    const earLeftMesh = new THREE.Mesh(earGeo, earMat);
    earLeftMesh.position.set(-0.04, -0.14, 0.02);
    earLeftMesh.scale.set(0.68, 1.0, 1.08);
    earLeftMesh.castShadow = true;
    earLeftMesh.receiveShadow = true;
    earLeftPivot.add(earLeftMesh);
    headPivot.add(earLeftPivot);

    const earRightPivot = new THREE.Group();
    earRightPivot.position.set(0.27, 0.13, 0.0);
    const earRightMesh = new THREE.Mesh(earGeo, earMat);
    earRightMesh.position.set(0.04, -0.14, 0.02);
    earRightMesh.scale.set(0.68, 1.0, 1.08);
    earRightMesh.castShadow = true;
    earRightMesh.receiveShadow = true;
    earRightPivot.add(earRightMesh);
    headPivot.add(earRightPivot);

    // Long coat ear fringe wisps
    const earFringeGroupL = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.095, 0.26, 14)),
      accentFurMat,
    );
    earFringeGroupL.position.set(-0.04, -0.34, 0.02);
    earFringeGroupL.rotation.x = Math.PI;
    earFringeGroupL.scale.set(0.75, 1.0, 1.0);
    earLeftPivot.add(earFringeGroupL);

    const earFringeGroupR = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.095, 0.26, 14)),
      accentFurMat,
    );
    earFringeGroupR.position.set(0.04, -0.34, 0.02);
    earFringeGroupR.rotation.x = Math.PI;
    earFringeGroupR.scale.set(0.75, 1.0, 1.0);
    earRightPivot.add(earFringeGroupR);

    // --- Separately Pivoted Tail ---
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.67, -0.58);
    puppyRoot.add(tailPivot);

    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.14, -0.16),
      new THREE.Vector3(0, 0.34, -0.18),
      new THREE.Vector3(0, 0.44, -0.05),
    ]);
    const tailGeo = trackGeo(new THREE.TubeGeometry(tailCurve, 20, 0.068, 12, false));
    const tailMesh = new THREE.Mesh(tailGeo, earMat);
    tailMesh.castShadow = true;
    tailPivot.add(tailMesh);

    const tailTipGeo = trackGeo(new THREE.SphereGeometry(0.095, 16, 12));
    const tailTip = new THREE.Mesh(tailTipGeo, muzzleMat);
    tailTip.position.set(0, 0.44, -0.05);
    tailTip.castShadow = true;
    tailPivot.add(tailTip);

    // Pre-compile shaders once on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Current interpolated color helpers (zero GC in loop)
    const _targetMainColor = new THREE.Color();
    const _targetAccentColor = new THREE.Color();
    const _targetMuzzleColor = new THREE.Color();
    const _targetEarColor = new THREE.Color();

    let currentCoat: CoatTypeId = coatRef.current;
    let disposed = false;
    let frameId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const applyImmediateCoat = (id: CoatTypeId) => {
      const cfg = COAT_CONFIG[id];
      furMat.color.setHex(cfg.mainColor);
      accentFurMat.color.setHex(cfg.accentColor);
      muzzleMat.color.setHex(cfg.muzzleColor);
      earMat.color.setHex(cfg.earColor);
      furMat.roughness = cfg.roughness;
      furMat.bumpScale = cfg.bumpScale;
      furMat.sheen = cfg.sheen;
      torsoGroup.scale.copy(cfg.bodyScale);
      headPivot.scale.setScalar(cfg.headScale);
      earLeftPivot.scale.copy(cfg.earScale);
      earRightPivot.scale.copy(cfg.earScale);
      earLeftPivot.position.y = 0.13 + cfg.earYOffset;
      earRightPivot.position.y = 0.13 + cfg.earYOffset;
      tailPivot.scale.setScalar(cfg.tailScale);
      ruffGroup.scale.setScalar(cfg.ruffScale);
      densePuffGroup.scale.setScalar(cfg.densePuffScale);
      legFringeGroup.scale.setScalar(cfg.longFringeScale);
      earFringeGroupL.scale.set(0.75 * cfg.longFringeScale, cfg.longFringeScale, cfg.longFringeScale);
      earFringeGroupR.scale.set(0.75 * cfg.longFringeScale, cfg.longFringeScale, cfg.longFringeScale);
    };
    applyImmediateCoat(currentCoat);

    // Cancel scripted camera reset immediately if user grabs OrbitControls
    const handleControlStart = () => {
      resetPendingRef.current = false;
    };
    controls.addEventListener('start', handleControlStart);

    // ResizeObserver for crisp layout across desktop & mobile
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, Math.floor(entry.contentRect.width));
      const h = Math.max(1, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      scheduleFrame();
    });
    resizeObserver.observe(container);

    // WebGL context loss/restore safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelScheduled();
      onUnavailableRef.current('3D vaizdas laikinai pristabdytas — rodoma statinė iliustracija.');
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const cancelScheduled = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        frameId = 0;
      }
    };

    const afterDraw = (cb: () => void) => {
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
    };

    let renderBusy = false;

    const tick = () => {
      if (disposed) return;
      if (!isVisibleRef.current) {
        renderBusy = false;
        return;
      }

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const motionActive = !reducedMotionRef.current;
      if (motionActive) {
        elapsed += dt;
      }

      // Smooth coat transition interpolation
      const cfg = COAT_CONFIG[coatRef.current];
      const dampLambda = motionActive ? 6.5 : 40;
      currentCoat = coatRef.current;

      _targetMainColor.setHex(cfg.mainColor);
      _targetAccentColor.setHex(cfg.accentColor);
      _targetMuzzleColor.setHex(cfg.muzzleColor);
      _targetEarColor.setHex(cfg.earColor);

      furMat.color.lerp(_targetMainColor, 1 - Math.exp(-dampLambda * dt));
      accentFurMat.color.lerp(_targetAccentColor, 1 - Math.exp(-dampLambda * dt));
      muzzleMat.color.lerp(_targetMuzzleColor, 1 - Math.exp(-dampLambda * dt));
      earMat.color.lerp(_targetEarColor, 1 - Math.exp(-dampLambda * dt));
      furMat.roughness = THREE.MathUtils.damp(furMat.roughness, cfg.roughness, dampLambda, dt);
      furMat.bumpScale = THREE.MathUtils.damp(furMat.bumpScale, cfg.bumpScale, dampLambda, dt);
      furMat.sheen = THREE.MathUtils.damp(furMat.sheen, cfg.sheen, dampLambda, dt);

      torsoGroup.scale.x = THREE.MathUtils.damp(torsoGroup.scale.x, cfg.bodyScale.x, dampLambda, dt);
      torsoGroup.scale.y = THREE.MathUtils.damp(torsoGroup.scale.y, cfg.bodyScale.y, dampLambda, dt);
      torsoGroup.scale.z = THREE.MathUtils.damp(torsoGroup.scale.z, cfg.bodyScale.z, dampLambda, dt);

      const hS = THREE.MathUtils.damp(headPivot.scale.x, cfg.headScale, dampLambda, dt);
      headPivot.scale.setScalar(hS);

      earLeftPivot.scale.x = THREE.MathUtils.damp(earLeftPivot.scale.x, cfg.earScale.x, dampLambda, dt);
      earLeftPivot.scale.y = THREE.MathUtils.damp(earLeftPivot.scale.y, cfg.earScale.y, dampLambda, dt);
      earLeftPivot.scale.z = THREE.MathUtils.damp(earLeftPivot.scale.z, cfg.earScale.z, dampLambda, dt);
      earRightPivot.scale.copy(earLeftPivot.scale);

      const earPosY = THREE.MathUtils.damp(earLeftPivot.position.y, 0.13 + cfg.earYOffset, dampLambda, dt);
      earLeftPivot.position.y = earPosY;
      earRightPivot.position.y = earPosY;

      const tS = THREE.MathUtils.damp(tailPivot.scale.x, cfg.tailScale, dampLambda, dt);
      tailPivot.scale.setScalar(tS);

      const rS = THREE.MathUtils.damp(ruffGroup.scale.x, cfg.ruffScale, dampLambda, dt);
      ruffGroup.scale.setScalar(rS);
      ruffGroup.visible = rS > 0.03;

      const dS = THREE.MathUtils.damp(densePuffGroup.scale.x, cfg.densePuffScale, dampLambda, dt);
      densePuffGroup.scale.setScalar(dS);
      densePuffGroup.visible = dS > 0.03;

      const lS = THREE.MathUtils.damp(legFringeGroup.scale.x, cfg.longFringeScale, dampLambda, dt);
      legFringeGroup.scale.setScalar(lS);
      legFringeGroup.visible = lS > 0.03;
      earFringeGroupL.visible = lS > 0.03;
      earFringeGroupR.visible = lS > 0.03;
      earFringeGroupL.scale.set(0.75 * lS, lS, lS);
      earFringeGroupR.scale.set(0.75 * lS, lS, lS);

      // Subtle living motion (wagging tail, gentle ear tilt, soft breathing)
      if (motionActive) {
        const wag = Math.sin(elapsed * 3.4) * 0.34;
        tailPivot.rotation.z = wag;
        tailPivot.rotation.x = cfg.tailCurlZ + Math.sin(elapsed * 1.7) * 0.05;

        const earBob = Math.sin(elapsed * 1.35) * 0.065;
        earLeftPivot.rotation.z = 0.24 + earBob;
        earRightPivot.rotation.z = -0.24 - earBob;

        headPivot.rotation.z = Math.sin(elapsed * 0.85) * 0.035;
        headPivot.rotation.x = Math.sin(elapsed * 0.65) * 0.025;
        torsoGroup.position.y = 0.56 + Math.sin(elapsed * 1.9) * 0.008;
      } else {
        tailPivot.rotation.z = 0.14;
        tailPivot.rotation.x = cfg.tailCurlZ;
        earLeftPivot.rotation.z = 0.22;
        earRightPivot.rotation.z = -0.22;
        headPivot.rotation.z = 0;
        headPivot.rotation.x = 0;
        torsoGroup.position.y = 0.56;
      }

      // Smooth camera reset
      if (resetPendingRef.current) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, DEFAULT_CAMERA_POS.x, 7, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, DEFAULT_CAMERA_POS.y, 7, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, DEFAULT_CAMERA_POS.z, 7, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, DEFAULT_TARGET.x, 7, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, DEFAULT_TARGET.y, 7, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, DEFAULT_TARGET.z, 7, dt);
        if (camera.position.distanceTo(DEFAULT_CAMERA_POS) < 0.02) {
          camera.position.copy(DEFAULT_CAMERA_POS);
          controls.target.copy(DEFAULT_TARGET);
          resetPendingRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      const isCoatSettled = Math.abs(rS - cfg.ruffScale) < 0.01 && Math.abs(dS - cfg.densePuffScale) < 0.01;
      const shouldContinue = motionActive || resetPendingRef.current || !isCoatSettled;

      if (shouldContinue && isVisibleRef.current) {
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      } else {
        renderBusy = false;
      }
    };

    const scheduleFrame = () => {
      if (disposed || !isVisibleRef.current) return;
      if (!renderBusy) {
        renderBusy = true;
        lastTime = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    wakeRenderRef.current = scheduleFrame;
    controls.addEventListener('change', () => {
      if (!renderBusy) scheduleFrame();
    });

    // Kick off initial render
    scheduleFrame();

    return () => {
      disposed = true;
      wakeRenderRef.current = null;
      cancelScheduled();
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      // Keep ESLint happy about used variable
      void currentCoat;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] cursor-grab active:cursor-grabbing touch-none"
    />
  );
}
