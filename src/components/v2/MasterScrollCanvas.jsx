import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  LinearFilter,
  PlaneGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
} from 'three';
import { MOTION } from '../../design/motion';

/* ============================================================================
   1. CONTINUOUS CAMERA RIG — SMOOTH JOURNEY THROUGH ALL 6 SCENES
   ============================================================================ */
function MasterCameraRig({ scrollStateRef, isMobile, isRtl }) {
  const smoothPos = useRef(new Vector3(0, 0, 5.2));
  const smoothLook = useRef(new Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = scrollStateRef.current;
    const rtlSign = isRtl ? -1 : 1;
    const px = s.pointer?.x || 0;
    const py = s.pointer?.y || 0;

    // Continuous Z-journey & subtle lateral drift per active scene weight
    let targetX = px * 0.24;
    let targetY = py * 0.14;
    let targetZ = 5.2;
    let lookX = 0;
    let lookY = 0;
    let lookZ = 0;

    // Transition 1: gentle orbital sweep around the particle morph
    if (s.t1Weight > 0.01) {
      targetX += Math.sin(s.t1Progress * Math.PI) * 0.45 * rtlSign * s.t1Weight;
      targetZ -= s.t1Weight * 0.45;
    }

    // Services: dive into the 3D architectural tunnel along Z
    if (s.servicesWeight > 0.01) {
      const dive = (s.servicesProgress || 0) * 3.2;
      targetZ = 5.2 - dive * s.servicesWeight;
      lookZ = -dive * s.servicesWeight - 2.0;
      targetX += px * 0.32 * s.servicesWeight;
    }

    // Metrics: pull back slightly over the reactive data wave
    if (s.metricsWeight > 0.01) {
      targetY += 0.35 * s.metricsWeight;
      targetZ = 5.2 + 0.3 * s.metricsWeight;
    }

    // Projects: center camera directly on the 3D monitor gallery
    if (!isMobile && s.projectsWeight > 0.01) {
      targetX = px * 0.28;
      targetY = py * 0.12;
      targetZ = 4.65;
      lookX = 0;
      lookY = 0;
      lookZ = 0;
    }

    // Final CTA: intimate warm zoom into copper light aura
    if (s.ctaWeight > 0.01) {
      targetZ = 5.2 - 0.5 * s.ctaWeight;
    }

    const lerpFactor = 1 - Math.exp(-5.5 * dt);
    smoothPos.current.x += (targetX - smoothPos.current.x) * lerpFactor;
    smoothPos.current.y += (targetY - smoothPos.current.y) * lerpFactor;
    smoothPos.current.z += (targetZ - smoothPos.current.z) * lerpFactor;

    smoothLook.current.x += (lookX - smoothLook.current.x) * lerpFactor;
    smoothLook.current.y += (lookY - smoothLook.current.y) * lerpFactor;
    smoothLook.current.z += (lookZ - smoothLook.current.z) * lerpFactor;

    state.camera.position.copy(smoothPos.current);
    state.camera.lookAt(smoothLook.current);
  });

  return null;
}

/* ============================================================================
   2. HERO PORTRAIT DEPTH + SCROLL-VELOCITY DISSOLVE SHADER
   ============================================================================ */
const HERO_VERT = /* glsl */ `
  uniform float uDissolve;
  uniform float uVelocity;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += uDissolve * 0.55;
    // Scroll-velocity subtle shear/wave
    pos.y += sin(uv.x * 3.14159) * clamp(uVelocity * 0.004, -0.14, 0.14);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const HERO_FRAG = /* glsl */ `
  uniform sampler2D uTexture;
  uniform sampler2D uDepthMap;
  uniform vec2 uPointer;
  uniform float uStrength;
  uniform float uTime;
  uniform float uDissolve;
  uniform float uOpacity;
  uniform float uVelocity;
  uniform vec3 uRimColor;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    if (uOpacity <= 0.01) discard;
    float depth = texture2D(uDepthMap, vUv).r;
    float velDistort = clamp(uVelocity * 0.0008, -0.025, 0.025);
    vec2 displacedUv = vUv + uPointer * (depth - 0.35) * uStrength + vec2(0.0, velDistort * depth);
    displacedUv.x += sin(vUv.y * 32.0 + uTime * 3.2) * 0.03 * uDissolve;
    displacedUv = clamp(displacedUv, 0.002, 0.998);

    vec4 tex = texture2D(uTexture, displacedUv);
    if (tex.a < 0.02) discard;

    float n = noise(vUv * 16.0 + vec2(0.0, uDissolve * 3.0));
    float threshold = uDissolve * 1.12;
    if (uDissolve > 0.01 && n < threshold) discard;

    float emberEdge = smoothstep(threshold, threshold + 0.15, n);
    float emberGlow = (1.0 - emberEdge) * step(0.02, uDissolve);

    float edgeMask = smoothstep(0.05, 0.45, tex.a) * (1.0 - smoothstep(0.55, 0.98, tex.a));
    float sideBias = smoothstep(0.35, 0.85, vUv.x) * smoothstep(0.18, 0.34, vUv.y);
    float shimmer = 0.85 + 0.15 * sin(uTime * 1.1 + vUv.y * 4.0);

    vec3 col = tex.rgb + uRimColor * (edgeMask * sideBias * 0.55 * shimmer + emberGlow * 1.6);
    gl_FragColor = vec4(col, tex.a * uOpacity);
  }
`;

function HeroPortraitStage({ scrollStateRef, isMobile, isRtl, onReady }) {
  const meshRef = useRef();
  const matRef = useRef();
  const smoothPointer = useRef(new Vector2(0, 0));
  const [textures, setTextures] = useState(null);

  const textureUrl = isMobile
    ? '/samer/poses/hero-placeholder-mobile.webp'
    : '/samer/poses/hero-placeholder.webp';
  const depthUrl = '/samer/poses/hero-placeholder-depth.webp';

  useEffect(() => {
    let active = true;
    const loader = new TextureLoader();
    Promise.all([loader.loadAsync(textureUrl), loader.loadAsync(depthUrl)])
      .then(([colorTex, depthTex]) => {
        if (!active) {
          colorTex.dispose();
          depthTex.dispose();
          return;
        }
        colorTex.colorSpace = SRGBColorSpace;
        colorTex.minFilter = LinearFilter;
        colorTex.magFilter = LinearFilter;
        depthTex.minFilter = LinearFilter;
        depthTex.magFilter = LinearFilter;
        setTextures({ colorTex, depthTex });
        if (onReady) onReady();
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [textureUrl, depthUrl, onReady]);

  useEffect(() => {
    return () => {
      if (textures) {
        textures.colorTex.dispose();
        textures.depthTex.dispose();
      }
    };
  }, [textures]);

  const uniforms = useMemo(() => {
    if (!textures) return null;
    return {
      uTexture: { value: textures.colorTex },
      uDepthMap: { value: textures.depthTex },
      uPointer: { value: new Vector2(0, 0) },
      uStrength: { value: MOTION.parallax.heroDepthStrength },
      uTime: { value: 0 },
      uDissolve: { value: 0 },
      uOpacity: { value: 1 },
      uVelocity: { value: 0 },
      uRimColor: { value: new Color('#D4843E') },
    };
  }, [textures]);

  useFrame((state) => {
    if (!meshRef.current || !matRef.current) return;
    const s = scrollStateRef.current;
    const rtlSign = isRtl ? -1 : 1;
    const dissolve = Math.max(0, Math.min(1, s.heroOut || 0));
    const opacity = Math.max(0, 1 - dissolve * 1.15);

    // Desktop renders hero portrait in fixed canvas; mobile uses crisp static LCP poster in Hero & real 3D particles below
    meshRef.current.visible = opacity > 0.01 && !isMobile;
    if (!meshRef.current.visible) return;

    const targetX = (s.pointer?.x || 0) * rtlSign;
    const targetY = s.pointer?.y || 0;
    smoothPointer.current.x += (targetX - smoothPointer.current.x) * MOTION.parallax.damping;
    smoothPointer.current.y += (targetY - smoothPointer.current.y) * MOTION.parallax.damping;

    matRef.current.uniforms.uPointer.value.copy(smoothPointer.current);
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uDissolve.value = dissolve;
    matRef.current.uniforms.uOpacity.value = opacity;
    matRef.current.uniforms.uVelocity.value = s.velocity || 0;

    meshRef.current.position.x = 1.65 * rtlSign;
    meshRef.current.position.y = -0.08 + dissolve * 0.22;
    meshRef.current.rotation.y = smoothPointer.current.x * MOTION.parallax.heroTiltMaxRad;
    meshRef.current.rotation.x = -smoothPointer.current.y * (MOTION.parallax.heroTiltMaxRad * 0.65);
  });

  if (!uniforms) return null;

  return (
    <mesh ref={meshRef} position={[1.65, -0.08, 0]}>
      <planeGeometry args={[2.55, 3.2, 16, 16]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={HERO_VERT}
        fragmentShader={HERO_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

/* ============================================================================
   3. TRANSITION 1 — GPU PARTICLE MORPH (2,400 DESKTOP / 600 MOBILE)
      Portrait Silhouette -> Architectural E-Commerce Product Boxes + Data Stream
   ============================================================================ */
const MORPH_VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  attribute float aMixColor;

  uniform float uMorph;
  uniform float uTime;
  uniform float uVelocity;
  uniform vec2 uPointer;

  varying float vMixColor;
  varying float vAlpha;

  void main() {
    // Staggered per-particle morph curve
    float localMorph = smoothstep(aSeed * 0.25, 0.75 + aSeed * 0.25, uMorph);

    // 3D spiral curl mid-flight so particles swirl organically from portrait -> commerce grid
    float midFlight = sin(localMorph * 3.14159);
    float angle = aSeed * 6.28318 + uTime * 0.9;
    vec3 curl = vec3(cos(angle), sin(angle * 0.7), sin(angle)) * midFlight * 0.85;

    vec3 pos = mix(position, aTarget, localMorph) + curl;

    // Gentle living data drift when assembled
    pos.y += sin(uTime * 1.4 + aSeed * 12.0) * 0.04 * localMorph;
    pos.z += clamp(uVelocity * 0.008, -0.35, 0.35) * (aSeed - 0.5);

    // Pointer magnetic deflection
    pos.x += uPointer.x * 0.14 * (0.5 + aSeed * 0.5);
    pos.y += uPointer.y * 0.10 * (0.5 + aSeed * 0.5);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((16.0 + aSeed * 14.0) / -mvPos.z, 2.0, 9.0);

    vMixColor = aMixColor;
    vAlpha = 0.45 + 0.55 * midFlight + 0.35 * localMorph;
  }
`;

const MORPH_FRAG = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vMixColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, d);
    vec3 col = mix(uColorA, uColorB, vMixColor);
    gl_FragColor = vec4(col, soft * vAlpha * uOpacity);
  }
`;

function PortraitToCommerceMorph({ scrollStateRef, isMobile, isRtl }) {
  const pointsRef = useRef();
  const matRef = useRef();
  const count = isMobile ? 600 : 2400;

  const geom = useMemo(() => {
    const g = new BufferGeometry();
    const posA = new Float32Array(count * 3);
    const posB = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const mixColor = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      seeds[i] = r3;

      // aPosA: Portrait head + shoulders silhouette distribution
      if (i < count * 0.35) {
        // Head oval
        const ang = r1 * Math.PI * 2;
        const rad = Math.sqrt(r2);
        posA[i * 3] = Math.cos(ang) * rad * 0.52;
        posA[i * 3 + 1] = 0.62 + Math.sin(ang) * rad * 0.65;
        posA[i * 3 + 2] = (r3 - 0.5) * 0.22;
      } else {
        // Shoulders & torso
        posA[i * 3] = (r1 - 0.5) * 1.95;
        posA[i * 3 + 1] = -0.15 - r2 * 1.25;
        posA[i * 3 + 2] = (r3 - 0.5) * 0.25;
      }

      // aPosB: Architectural E-Commerce Product Boxes (3x2 floating grid) + Flowing Data Arcs
      if (i < count * 0.65) {
        const boxIdx = i % 6;
        const col = (boxIdx % 3) - 1;
        const row = Math.floor(boxIdx / 3) - 0.5;
        const cx = col * 0.92;
        const cy = row * 0.95;
        const cz = (col === 0 ? 0.25 : -0.15);
        // Distribute points on edges/faces of each product box
        const face = i % 3;
        const bx = (r1 - 0.5) * 0.56;
        const by = (r2 - 0.5) * 0.56;
        const bz = (r3 > 0.5 ? 1 : -1) * 0.28;
        posB[i * 3] = cx + (face === 0 ? bx : face === 1 ? bz : bx);
        posB[i * 3 + 1] = cy + (face === 0 ? by : face === 1 ? by : bz);
        posB[i * 3 + 2] = cz + (face === 0 ? bz : face === 1 ? bx : by);
        mixColor[i] = boxIdx % 2 === 0 ? 0.85 : 0.25;
      } else {
        // Flowing data-stream ribbons arcing across the boxes (Shopify <-> İKAS sync)
        const u = r1;
        const lane = (i % 4) - 1.5;
        posB[i * 3] = (u - 0.5) * 2.8;
        posB[i * 3 + 1] = Math.sin(u * Math.PI * 2 + lane) * 0.58 + lane * 0.14;
        posB[i * 3 + 2] = Math.cos(u * Math.PI * 2) * 0.45;
        mixColor[i] = 1.0;
      }
    }

    g.setAttribute('position', new BufferAttribute(posA, 3));
    g.setAttribute('aTarget', new BufferAttribute(posB, 3));
    g.setAttribute('aSeed', new BufferAttribute(seeds, 1));
    g.setAttribute('aMixColor', new BufferAttribute(mixColor, 1));
    return g;
  }, [count]);

  useEffect(() => () => geom.dispose(), [geom]);

  const uniforms = useMemo(
    () => ({
      uMorph: { value: 0 },
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uPointer: { value: new Vector2(0, 0) },
      uOpacity: { value: 0 },
      uColorA: { value: new Color('#F4F0E8') },
      uColorB: { value: new Color('#D4843E') },
    }),
    []
  );

  useFrame((state) => {
    if (!pointsRef.current || !matRef.current) return;
    const s = scrollStateRef.current;
    const rtlSign = isRtl ? -1 : 1;

    // Active ONLY during Hero dissolve -> Transition 1 (cleanly fades to 0 once entering Services/Projects/CTA)
    const morph = Math.max(0, Math.min(1, (s.heroOut || 0) * 0.55 + (s.t1Progress || 0) * 0.75));
    const afterT1 = Math.min(1, ((s.servicesWeight || 0) + (s.metricsWeight || 0) + (s.projectsWeight || 0) + (s.ctaWeight || 0)) * 1.5);
    const heroFade = (s.heroOut || 0) * (1 - Math.min(1, (s.t1Progress || 0) * 1.2));
    const vis = Math.max(heroFade * 0.9, s.t1Weight || 0) * (1 - afterT1);

    pointsRef.current.visible = vis > 0.02;
    if (!pointsRef.current.visible) return;

    // Cleanly offset right (LTR) or left (RTL) — ZERO overlap with left comparison table
    pointsRef.current.position.x = (isMobile ? 0 : 2.05) * rtlSign;
    pointsRef.current.position.y = isMobile ? -0.2 : 0.05;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.12 * morph;

    matRef.current.uniforms.uMorph.value = morph;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uVelocity.value = s.velocity || 0;
    matRef.current.uniforms.uPointer.value.set(s.pointer?.x || 0, s.pointer?.y || 0);
    matRef.current.uniforms.uOpacity.value = Math.min(1, vis * 1.15);
  });

  return (
    <points ref={pointsRef} geometry={geom} visible={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={MORPH_VERT}
        fragmentShader={MORPH_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

/* ============================================================================
   4. SERVICES 3D DEPTH TUNNEL + 5 CUSTOM SHADER / PARTICLE ARTIFACTS
      (Zero basic cube/torus primitives!)
   ============================================================================ */
const WAVE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uVelocity;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vElev;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave1 = sin(pos.x * 3.4 + uTime * 2.2) * cos(pos.y * 2.8 + uTime * 1.6);
    float wave2 = sin(length(pos.xy - uPointer * 1.2) * 5.0 - uTime * 3.0) * 0.16;
    float elev = wave1 * 0.24 + wave2 + clamp(uVelocity * 0.004, -0.15, 0.15);
    pos.z += elev;
    vElev = elev;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const WAVE_FRAG = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uAccent;
  varying vec2 vUv;
  varying float vElev;

  void main() {
    // Crisp glowing topographic contour lines
    float line = abs(fract(vElev * 8.0) - 0.5);
    float contour = 1.0 - smoothstep(0.02, 0.11, line);
    float edgeFade = smoothstep(0.0, 0.15, vUv.x) * smoothstep(1.0, 0.85, vUv.x)
                   * smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
    vec3 col = mix(vec3(0.95, 0.94, 0.91) * 0.25, uAccent, contour);
    gl_FragColor = vec4(col, (0.18 + contour * 0.75) * edgeFade * uOpacity);
  }
`;

const FRESNEL_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vDisp;

  void main() {
    vec3 pos = position;
    float d = sin(pos.x * 4.0 + uTime * 1.7) * cos(pos.y * 4.0 - uTime * 1.3) * sin(pos.z * 4.0 + uTime) * 0.14;
    pos += normal * d;
    vDisp = d;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRESNEL_FRAG = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uAccent;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vDisp;

  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.4);
    vec3 base = vec3(0.08, 0.09, 0.11);
    vec3 col = mix(base, uAccent * 1.35, fresnel) + vec3(0.95, 0.94, 0.91) * smoothstep(0.06, 0.14, vDisp) * 0.25;
    gl_FragColor = vec4(col, (0.35 + fresnel * 0.65) * uOpacity);
  }
`;

function ServicesTunnelStage({ scrollStateRef, isMobile, isRtl }) {
  const groupRef = useRef();
  const artifactRefs = useRef([]);
  const waveMatRef = useRef();
  const fresnelMatRef = useRef();

  // Build 4 procedural particle/line geometries for Services 0, 2, 4 + Tunnel Frames
  const { tunnelGeom, latticeGeom, syncGeom, geodesicGeom, waveGeom } = useMemo(() => {
    // Architectural receding tunnel portal lines (8 octagonal frames along Z)
    const tPos = [];
    const frames = isMobile ? 5 : 8;
    for (let f = 0; f < frames; f++) {
      const z = -f * 1.35;
      const r = 1.55;
      const segs = 8;
      for (let s = 0; s < segs; s++) {
        const a1 = (s / segs) * Math.PI * 2 + Math.PI / 8;
        const a2 = ((s + 1) / segs) * Math.PI * 2 + Math.PI / 8;
        tPos.push(Math.cos(a1) * r, Math.sin(a1) * r, z, Math.cos(a2) * r, Math.sin(a2) * r, z);
      }
    }
    const tg = new BufferGeometry();
    tg.setAttribute('position', new BufferAttribute(new Float32Array(tPos), 3));

    // Service 0: Storefront Modular Particle Lattice
    const lPts = [];
    const n = isMobile ? 5 : 7;
    for (let x = 0; x < n; x++) {
      for (let y = 0; y < n; y++) {
        for (let z = 0; z < 3; z++) {
          lPts.push((x / (n - 1) - 0.5) * 1.4, (y / (n - 1) - 0.5) * 1.4, (z - 1) * 0.45);
        }
      }
    }
    const lg = new BufferGeometry();
    lg.setAttribute('position', new BufferAttribute(new Float32Array(lPts), 3));

    // Service 2: 3 Interlocking Orbital Sync Constellations
    const sPts = [];
    const ringPts = isMobile ? 70 : 160;
    for (let rIdx = 0; rIdx < 3; rIdx++) {
      for (let i = 0; i < ringPts; i++) {
        const a = (i / ringPts) * Math.PI * 2;
        const rad = 0.72 + rIdx * 0.16;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad * (rIdx === 0 ? 1 : rIdx === 1 ? 0.35 : 0.7);
        const z = Math.sin(a) * rad * (rIdx === 0 ? 0.25 : rIdx === 1 ? 0.92 : -0.7);
        sPts.push(x, y, z);
      }
    }
    const sg = new BufferGeometry();
    sg.setAttribute('position', new BufferAttribute(new Float32Array(sPts), 3));

    // Service 4: Recursive Geodesic Code-Pulse Cloud
    const gPts = [];
    const gCount = isMobile ? 160 : 380;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < gCount; i++) {
      const y = 1 - (i / (gCount - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = golden * i;
      gPts.push(Math.cos(theta) * rad * 0.95, y * 0.95, Math.sin(theta) * rad * 0.95);
    }
    const gg = new BufferGeometry();
    gg.setAttribute('position', new BufferAttribute(new Float32Array(gPts), 3));

    const wg = new PlaneGeometry(1.9, 1.9, isMobile ? 24 : 42, isMobile ? 24 : 42);

    return { tunnelGeom: tg, latticeGeom: lg, syncGeom: sg, geodesicGeom: gg, waveGeom: wg };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      tunnelGeom.dispose();
      latticeGeom.dispose();
      syncGeom.dispose();
      geodesicGeom.dispose();
      waveGeom.dispose();
    };
  }, [tunnelGeom, latticeGeom, syncGeom, geodesicGeom, waveGeom]);

  const waveUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uPointer: { value: new Vector2(0, 0) },
      uOpacity: { value: 0 },
      uAccent: { value: new Color('#D4843E') },
    }),
    []
  );

  const fresnelUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new Vector2(0, 0) },
      uOpacity: { value: 0 },
      uAccent: { value: new Color('#D4843E') },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const s = scrollStateRef.current;
    const vis = s.servicesWeight || 0;
    groupRef.current.visible = vis > 0.02;
    if (!groupRef.current.visible) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const rtlSign = isRtl ? -1 : 1;
    const activeIdx = s.activeServiceIndex || 0;
    const dive = (s.servicesProgress || 0) * 3.2;

    groupRef.current.position.x = (isMobile ? 0 : 1.75) * rtlSign;
    groupRef.current.position.z = -dive + 0.1;

    if (waveMatRef.current) {
      waveMatRef.current.uniforms.uTime.value = t;
      waveMatRef.current.uniforms.uVelocity.value = s.velocity || 0;
      waveMatRef.current.uniforms.uPointer.value.set(s.pointer?.x || 0, s.pointer?.y || 0);
      waveMatRef.current.uniforms.uOpacity.value = vis;
    }
    if (fresnelMatRef.current) {
      fresnelMatRef.current.uniforms.uTime.value = t;
      fresnelMatRef.current.uniforms.uPointer.value.set(s.pointer?.x || 0, s.pointer?.y || 0);
      fresnelMatRef.current.uniforms.uOpacity.value = vis;
    }

    artifactRefs.current.forEach((obj, idx) => {
      if (!obj) return;
      const isFocused = idx === activeIdx;
      const targetScale = isFocused ? 1.0 : 0.001;
      const next = obj.scale.x + (targetScale - obj.scale.x) * (1 - Math.exp(-8 * dt));
      obj.scale.setScalar(next);
      obj.visible = next > 0.02;
      if (obj.visible) {
        obj.rotation.y = t * 0.38 + (s.pointer?.x || 0) * 0.4;
        obj.rotation.x = Math.sin(t * 0.3) * 0.22 - (s.pointer?.y || 0) * 0.28;
      }
    });
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Receding Architectural Tunnel Portal Lines */}
      <lineSegments geometry={tunnelGeom}>
        <lineBasicMaterial color="#D4843E" transparent opacity={0.18} />
      </lineSegments>

      {/* 0: Storefront Modular Particle Lattice */}
      <group ref={(el) => { artifactRefs.current[0] = el; }}>
        <points geometry={latticeGeom}>
          <pointsMaterial color="#D4843E" size={0.055} transparent opacity={0.9} blending={AdditiveBlending} depthWrite={false} />
        </points>
      </group>

      {/* 1: Kinetic CRO Speed-Contour Wave Shader */}
      <group ref={(el) => { artifactRefs.current[1] = el; }}>
        <mesh geometry={waveGeom}>
          <shaderMaterial
            ref={waveMatRef}
            vertexShader={WAVE_VERT}
            fragmentShader={WAVE_FRAG}
            uniforms={waveUniforms}
            transparent
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* 2: Orbital Multi-Channel Stock Sync Constellations */}
      <group ref={(el) => { artifactRefs.current[2] = el; }}>
        <points geometry={syncGeom}>
          <pointsMaterial color="#E59852" size={0.042} transparent opacity={0.88} blending={AdditiveBlending} depthWrite={false} />
        </points>
      </group>

      {/* 3: Optical AI Fresnel Liquid-Crystal Orb */}
      <group ref={(el) => { artifactRefs.current[3] = el; }}>
        <mesh>
          <icosahedronGeometry args={[0.82, isMobile ? 2 : 4]} />
          <shaderMaterial
            ref={fresnelMatRef}
            vertexShader={FRESNEL_VERT}
            fragmentShader={FRESNEL_FRAG}
            uniforms={fresnelUniforms}
            transparent
          />
        </mesh>
      </group>

      {/* 4: Custom Software Geodesic Code-Pulse Cloud */}
      <group ref={(el) => { artifactRefs.current[4] = el; }}>
        <points geometry={geodesicGeom}>
          <pointsMaterial color="#F4F0E8" size={0.045} transparent opacity={0.85} blending={AdditiveBlending} depthWrite={false} />
        </points>
      </group>
    </group>
  );
}

/* ============================================================================
   5. METRICS REACTIVE DATA-WAVE PARTICLE FIELD
   ============================================================================ */
function MetricsDataWave({ scrollStateRef, isMobile }) {
  const pointsRef = useRef();
  const cols = isMobile ? 18 : 34;
  const rows = isMobile ? 12 : 20;

  const geom = useMemo(() => {
    const g = new BufferGeometry();
    const pos = new Float32Array(cols * rows * 3);
    let idx = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        pos[idx++] = (x / (cols - 1) - 0.5) * 7.5;
        pos[idx++] = -0.8;
        pos[idx++] = (z / (rows - 1) - 0.5) * 4.5 - 0.6;
      }
    }
    g.setAttribute('position', new BufferAttribute(pos, 3));
    return g;
  }, [cols, rows]);

  useEffect(() => () => geom.dispose(), [geom]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const s = scrollStateRef.current;
    const vis = s.metricsWeight || 0;
    pointsRef.current.visible = vis > 0.02;
    if (!pointsRef.current.visible) return;

    const attr = pointsRef.current.geometry.attributes.position;
    const t = state.clock.elapsedTime;
    const pulse = 0.25 + (s.metricsProgress || 0) * 0.45;
    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        const px = attr.getX(i);
        const pz = attr.getZ(i);
        const y = -0.9 + Math.sin(px * 0.9 + t * 1.5) * Math.cos(pz * 1.1 + t * 1.1) * pulse;
        attr.setY(i, y);
        i++;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geom} visible={false}>
      <pointsMaterial color="#D4843E" size={0.036} transparent opacity={0.55} blending={AdditiveBlending} depthWrite={false} />
    </points>
  );
}

/* ============================================================================
   6. UNIFIED PROJECTS 3D MONITOR GALLERY (SAME WEBGL CONTEXT!)
   ============================================================================ */
const PROJ_VERT = /* glsl */ `
  uniform float uHover;
  uniform float uVelocity;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin(uv.x * 5.0 + uTime * 2.2) * cos(uv.y * 4.0 + uTime * 1.6) * 0.04 * uHover;
    pos.y += sin(uv.x * 3.14159) * clamp(uVelocity * 0.0025, -0.08, 0.08);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const PROJ_FRAG = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uActive;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec3 uAccent;
  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.01) discard;
    float ripple = sin(vUv.y * 10.0 + uTime * 2.8) * 0.005 * uHover;
    vec2 rUv = clamp(vUv + vec2(ripple + 0.004 * uHover, 0.0), 0.002, 0.998);
    vec2 gUv = clamp(vUv + vec2(ripple * 0.5, 0.0), 0.002, 0.998);
    vec2 bUv = clamp(vUv + vec2(-ripple - 0.004 * uHover, 0.0), 0.002, 0.998);

    vec3 col = vec3(
      texture2D(uTexture, rUv).r,
      texture2D(uTexture, gUv).g,
      texture2D(uTexture, bUv).b
    );
    col *= mix(0.5, 1.0, uActive) + 0.08 * uHover;

    float borderX = step(vUv.x, 0.012) + step(0.988, vUv.x);
    float borderY = step(vUv.y, 0.018) + step(0.982, vUv.y);
    float border = clamp(borderX + borderY, 0.0, 1.0);
    col = mix(col, uAccent, border * mix(0.22, 0.9, max(uActive, uHover)));

    gl_FragColor = vec4(col, uOpacity);
  }
`;

function UnifiedProjectPlane({ project, index, activeIndex, scrollStateRef, isRtl, visible }) {
  const groupRef = useRef();
  const matRef = useRef();
  const [texture, setTexture] = useState(null);
  const isActive = index === activeIndex;

  // Lazy load texture ONLY when Projects stage becomes visible, dispose on unmount
  useEffect(() => {
    if (!visible || texture) return;
    let active = true;
    const loader = new TextureLoader();
    loader
      .loadAsync(project.media.desktopHero)
      .then((tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = SRGBColorSpace;
        tex.minFilter = LinearFilter;
        tex.magFilter = LinearFilter;
        setTexture(tex);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [visible, texture, project.media.desktopHero]);

  useEffect(() => {
    return () => {
      if (texture) texture.dispose();
    };
  }, [texture]);

  const uniforms = useMemo(() => {
    if (!texture) return null;
    return {
      uTexture: { value: texture },
      uHover: { value: 0 },
      uActive: { value: isActive ? 1 : 0 },
      uOpacity: { value: 0 },
      uVelocity: { value: 0 },
      uTime: { value: 0 },
      uAccent: { value: new Color(project.brandPrimary || '#D4843E') },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texture, project.brandPrimary]);

  useFrame((state, delta) => {
    if (!groupRef.current || !matRef.current) return;
    const s = scrollStateRef.current;
    const vis = s.projectsWeight || 0;
    groupRef.current.visible = vis > 0.03;
    if (!groupRef.current.visible) return;

    const dt = Math.min(delta, 0.05);
    const rtlSign = isRtl ? -1 : 1;
    const offset = Math.max(-3, Math.min(3, index - activeIndex));

    const targetX = offset * 2.45 * rtlSign;
    const targetZ = -Math.abs(offset) * 1.15;
    const targetRotY = -offset * 0.22 * rtlSign;
    const targetScale = isActive ? 1.02 : Math.max(0.74, 0.88 - Math.abs(offset) * 0.06);

    const k = 1 - Math.exp(-7 * dt);
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * k;
    groupRef.current.position.z += (targetZ - groupRef.current.position.z) * k;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * k;
    const sc = groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * k;
    groupRef.current.scale.set(sc, sc, 1);

    matRef.current.uniforms.uActive.value += ((isActive ? 1 : 0) - matRef.current.uniforms.uActive.value) * k;
    matRef.current.uniforms.uHover.value += (((isActive && s.projectHovered) ? 1 : 0) - matRef.current.uniforms.uHover.value) * k;
    matRef.current.uniforms.uOpacity.value = Math.min(1, vis * 1.35);
    matRef.current.uniforms.uVelocity.value = s.velocity || 0;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  if (!uniforms) return null;

  return (
    <group ref={groupRef} visible={false}>
      <mesh>
        <planeGeometry args={[2.9, 1.82, 20, 14]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={PROJ_VERT}
          fragmentShader={PROJ_FRAG}
          uniforms={uniforms}
          transparent
        />
      </mesh>
    </group>
  );
}

/* ============================================================================
   7. FINAL CTA POINTER-REACTIVE VOLUMETRIC COPPER LIGHT AURA
   ============================================================================ */
const AURA_FRAG = /* glsl */ `
  uniform vec2 uPointer;
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.01) discard;
    vec2 center = vec2(0.5) + uPointer * 0.22;
    float dist = length(vUv - center);
    float ring = smoothstep(0.48, 0.0, dist);
    float pulse = 0.85 + 0.15 * sin(uTime * 1.6);
    gl_FragColor = vec4(uColor, ring * ring * 0.42 * pulse * uOpacity);
  }
`;

function FinalCtaAura({ scrollStateRef }) {
  const meshRef = useRef();
  const matRef = useRef();
  const uniforms = useMemo(
    () => ({
      uPointer: { value: new Vector2(0, 0) },
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new Color('#D4843E') },
    }),
    []
  );

  useFrame((state) => {
    if (!meshRef.current || !matRef.current) return;
    const s = scrollStateRef.current;
    const vis = s.ctaWeight || 0;
    meshRef.current.visible = vis > 0.02;
    if (!meshRef.current.visible) return;
    matRef.current.uniforms.uPointer.value.set(s.pointer?.x || 0, s.pointer?.y || 0);
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uOpacity.value = vis;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -1.2]} visible={false}>
      <planeGeometry args={[9.0, 6.0]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}
        fragmentShader={AURA_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  );
}

export default function MasterScrollCanvas({
  scrollStateRef,
  isMobile,
  isRtl,
  onHeroReady,
  projects = [],
  activeProjectIndex = 0,
  projectsNearViewport = false,
}) {
  return (
    <div className="v2-canvas-layer fixed inset-0 z-[5] pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        style={{ pointerEvents: 'none', touchAction: 'auto' }}
        gl={{
          alpha: true,
          antialias: !isMobile,
          powerPreference: 'high-performance',
        }}
      >
        <MasterCameraRig scrollStateRef={scrollStateRef} isMobile={isMobile} isRtl={isRtl} />

        {/* Scene 0: Hero Depth Portrait */}
        <HeroPortraitStage
          scrollStateRef={scrollStateRef}
          isMobile={isMobile}
          isRtl={isRtl}
          onReady={onHeroReady}
        />

        {/* Scene 1: GPU Particle Morph (Portrait -> E-Commerce Storefront Boxes & Data Stream) */}
        <PortraitToCommerceMorph
          scrollStateRef={scrollStateRef}
          isMobile={isMobile}
          isRtl={isRtl}
        />

        {/* Scene 2: Services 3D Depth Tunnel + 5 Custom Shader/Particle Artifacts */}
        <ServicesTunnelStage
          scrollStateRef={scrollStateRef}
          isMobile={isMobile}
          isRtl={isRtl}
        />

        {/* Scene 3: Metrics Reactive Data-Wave Particle Field */}
        <MetricsDataWave scrollStateRef={scrollStateRef} isMobile={isMobile} />

        {/* Scene 4: Unified Projects 3D Monitor Gallery (Desktop — Same Single WebGL Context!) */}
        {!isMobile &&
          projects.map((proj, idx) => (
            <UnifiedProjectPlane
              key={proj.slug}
              project={proj}
              index={idx}
              activeIndex={activeProjectIndex}
              scrollStateRef={scrollStateRef}
              isRtl={isRtl}
              visible={projectsNearViewport}
            />
          ))}

        {/* Scene 6: Final CTA Volumetric Copper Light Aura */}
        <FinalCtaAura scrollStateRef={scrollStateRef} />
      </Canvas>
    </div>
  );
}
