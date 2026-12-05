import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  DodecahedronGeometry,
  IcosahedronGeometry,
  LinearFilter,
  OctahedronGeometry,
  SRGBColorSpace,
  TextureLoader,
  TorusGeometry,
  Vector2,
} from 'three';
import { MOTION } from '../../design/motion';

/* ============================================================================
   1. HERO PORTRAIT SHADER WITH DEPTH PARALLAX + SCROLL DISSOLVE TO COPPER EMBERS
   ============================================================================ */
const HERO_VERT = /* glsl */ `
  uniform float uDissolve;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    // Slight forward expansion as portrait dissolves into Transition 1
    pos.z += uDissolve * 0.45;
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
    vec2 displacedUv = vUv + uPointer * (depth - 0.35) * uStrength;
    // Gentle horizontal slice drift during dissolve
    displacedUv.x += sin(vUv.y * 28.0 + uTime * 3.0) * 0.025 * uDissolve;
    displacedUv = clamp(displacedUv, 0.002, 0.998);

    vec4 tex = texture2D(uTexture, displacedUv);
    if (tex.a < 0.02) discard;

    // Noise-based dissolve mask
    float n = noise(vUv * 14.0 + vec2(0.0, uDissolve * 2.5));
    float threshold = uDissolve * 1.15;
    if (uDissolve > 0.01 && n < threshold) discard;

    // Glowing copper ember edge right along the dissolve front
    float emberEdge = smoothstep(threshold, threshold + 0.14, n);
    float emberGlow = (1.0 - emberEdge) * step(0.02, uDissolve);

    // Subtle silhouette copper rim light (excluded from bottom fade)
    float edgeMask = smoothstep(0.05, 0.45, tex.a) * (1.0 - smoothstep(0.55, 0.98, tex.a));
    float sideBias = smoothstep(0.35, 0.85, vUv.x) * smoothstep(0.18, 0.34, vUv.y);
    float shimmer = 0.85 + 0.15 * sin(uTime * 1.1 + vUv.y * 4.0);

    vec3 col = tex.rgb + uRimColor * (edgeMask * sideBias * 0.55 * shimmer + emberGlow * 1.35);
    gl_FragColor = vec4(col, tex.a * uOpacity);
  }
`;

function HeroDissolveStage({ scrollStateRef, isMobile, isRtl, onReady }) {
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

  // Explicit GPU texture disposal on unmount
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
      uRimColor: { value: new Color('#D4843E') },
    };
  }, [textures]);

  useFrame((state) => {
    if (!meshRef.current || !matRef.current) return;
    const s = scrollStateRef.current;
    const rtlSign = isRtl ? -1 : 1;
    const dissolve = Math.max(0, Math.min(1, s.heroOut || 0));
    const opacity = Math.max(0, 1 - dissolve * 1.05);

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

    // Position in right column (LTR) or left column (RTL)
    meshRef.current.position.x = 1.65 * rtlSign;
    meshRef.current.position.y = -0.1 + dissolve * 0.25;
    meshRef.current.rotation.y = smoothPointer.current.x * MOTION.parallax.heroTiltMaxRad;
    meshRef.current.rotation.x = -smoothPointer.current.y * (MOTION.parallax.heroTiltMaxRad * 0.65);
  });

  if (!uniforms) return null;

  return (
    <mesh ref={meshRef} position={[1.65, -0.1, 0]}>
      <planeGeometry args={[2.55, 3.2, 1, 1]} />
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
   2. TRANSITION 1: SHOPIFY & İKAS COMMERCE CORES + FLOWING COPPER DATA STREAM
   ============================================================================ */
function CommerceDataFlowStage({ scrollStateRef, isMobile, isRtl }) {
  const groupRef = useRef();
  const coreARef = useRef();
  const coreBRef = useRef();
  const streamRef = useRef();

  const particleCount = isMobile ? 48 : 130;

  const { streamGeom, baseSeeds } = useMemo(() => {
    const geom = new BufferGeometry();
    const pos = new Float32Array(particleCount * 3);
    const seeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      seeds[i] = i / particleCount;
      pos[i * 3] = 0;
      pos[i * 3 + 1] = 0;
      pos[i * 3 + 2] = 0;
    }
    geom.setAttribute('position', new BufferAttribute(pos, 3));
    return { streamGeom: geom, baseSeeds: seeds };
  }, [particleCount]);

  useEffect(() => {
    return () => {
      streamGeom.dispose();
    };
  }, [streamGeom]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const s = scrollStateRef.current;
    const vis = s.t1Weight || 0;
    groupRef.current.visible = vis > 0.02;
    if (!groupRef.current.visible) return;

    const t = state.clock.elapsedTime;
    const rtlSign = isRtl ? -1 : 1;
    groupRef.current.position.x = (isMobile ? 0 : 1.55) * rtlSign;
    groupRef.current.scale.setScalar(0.65 + vis * 0.35);

    if (coreARef.current) {
      coreARef.current.rotation.y = t * 0.35;
      coreARef.current.rotation.x = Math.sin(t * 0.5) * 0.18;
    }
    if (coreBRef.current) {
      coreBRef.current.rotation.y = -t * 0.42;
      coreBRef.current.rotation.z = Math.cos(t * 0.45) * 0.2;
    }

    // Animate data stream particles flowing along an arc between Shopify Core (-1.0) & İKAS Core (+1.0)
    if (streamRef.current?.geometry?.attributes?.position) {
      const attr = streamRef.current.geometry.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        const u = (baseSeeds[i] + t * 0.22) % 1;
        const lane = (i % 3) - 1;
        const x = (u - 0.5) * 2.1;
        const y = Math.sin(u * Math.PI) * (0.45 + lane * 0.16);
        const z = Math.cos(u * Math.PI * 2 + lane) * 0.28;
        attr.setXYZ(i, x, y, z);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} visible={false} position={[1.55, 0, -0.3]}>
      {/* Core A: Shopify Storefront Cube */}
      <group ref={coreARef} position={[-1.05, 0.12, 0]}>
        <mesh>
          <boxGeometry args={[0.72, 0.72, 0.72]} />
          <meshStandardMaterial color="#16191F" metalness={0.55} roughness={0.35} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.84, 0.84, 0.84]} />
          <meshBasicMaterial color="#D4843E" wireframe transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Core B: İKAS Commerce Octahedron */}
      <group ref={coreBRef} position={[1.05, -0.1, 0]}>
        <mesh>
          <octahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial color="#191C22" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.64, 0]} />
          <meshBasicMaterial color="#E59852" wireframe transparent opacity={0.55} />
        </mesh>
      </group>

      {/* Flowing Copper Data Stream */}
      <points ref={streamRef} geometry={streamGeom}>
        <pointsMaterial
          color="#D4843E"
          size={0.045}
          transparent
          opacity={0.85}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* ============================================================================
   3. SERVICES STAGE: 5 DISTINCT ARCHITECTURAL 3D OBJECTS (1 PER SERVICE)
   ============================================================================ */
function Services3DStage({ scrollStateRef, isMobile, isRtl }) {
  const groupRef = useRef();
  const itemRefs = useRef([]);

  const geometries = useMemo(() => {
    return [
      new BoxGeometry(0.95, 0.95, 0.95),          // 0: Site Kurulumu (Storefront Cube)
      new TorusGeometry(0.68, 0.18, 16, 48),      // 1: Hız & CRO (Performance Ring)
      new OctahedronGeometry(0.76, 0),            // 2: Stok & Depo (Sync Octahedron)
      new DodecahedronGeometry(0.72, 0),          // 3: Ürün Görsel & AI (Optical Prism)
      new IcosahedronGeometry(0.78, 1),           // 4: Özel Yazılım (Architecture Mesh)
    ];
  }, []);

  // Dispose all 5 geometries cleanly on unmount
  useEffect(() => {
    return () => {
      geometries.forEach((g) => g.dispose());
    };
  }, [geometries]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const s = scrollStateRef.current;
    const vis = s.servicesWeight || 0;
    groupRef.current.visible = vis > 0.02 && !isMobile;
    if (!groupRef.current.visible) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const rtlSign = isRtl ? -1 : 1;
    const activeIdx = s.activeServiceIndex || 0;

    groupRef.current.position.x = 1.65 * rtlSign;
    groupRef.current.scale.setScalar(0.7 + vis * 0.3);

    itemRefs.current.forEach((obj, idx) => {
      if (!obj) return;
      const isFocused = idx === activeIdx;
      const targetScale = isFocused ? 1.05 : 0.001;
      const nextScale = obj.scale.x + (targetScale - obj.scale.x) * (1 - Math.exp(-9 * dt));
      obj.scale.setScalar(nextScale);
      obj.visible = nextScale > 0.02;
      if (obj.visible) {
        obj.rotation.y = t * 0.45 + idx * 0.8 + (s.pointer?.x || 0) * 0.35;
        obj.rotation.x = Math.sin(t * 0.35 + idx) * 0.25 - (s.pointer?.y || 0) * 0.25;
      }
    });
  });

  return (
    <group ref={groupRef} visible={false} position={[1.65, 0, -0.2]}>
      {geometries.map((geom, idx) => (
        <group
          key={idx}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
        >
          <mesh geometry={geom}>
            <meshStandardMaterial color="#15181E" metalness={0.65} roughness={0.28} />
          </mesh>
          <mesh geometry={geom} scale={1.12}>
            <meshBasicMaterial color="#D4843E" wireframe transparent opacity={0.52} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ============================================================================
   4. SUBTLE BACKGROUND AMBIENT COPPER MOTES (SHARED ACROSS ALL SCENES)
   ============================================================================ */
function BackgroundMotes({ scrollStateRef, count }) {
  const pointsRef = useRef();
  const geom = useMemo(() => {
    const g = new BufferGeometry();
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 45.164) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 8.5;
      arr[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 5.8;
      arr[i * 3 + 2] = -1.6 - (s3 - Math.floor(s3)) * 2.4;
    }
    g.setAttribute('position', new BufferAttribute(arr, 3));
    return g;
  }, [count]);

  useEffect(() => () => geom.dispose(), [geom]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const s = scrollStateRef.current;
    // Dim motes gently when dedicated Projects 3D stage is in focus
    const projectDim = 1 - (s.projectsWeight || 0) * 0.75;
    pointsRef.current.visible = projectDim > 0.1;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015 + (s.pointer?.x || 0) * 0.03;
  });

  return (
    <points ref={pointsRef} geometry={geom}>
      <pointsMaterial
        color="#D4843E"
        size={0.022}
        transparent
        opacity={0.32}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function MasterScrollCanvas({ scrollStateRef, isMobile, isRtl, onHeroReady }) {
  return (
    <div
      className="fixed inset-0 z-[5] pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{
          alpha: true,
          antialias: !isMobile,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#F4F0E8" />
        <pointLight position={[-3, -2, 3]} intensity={1.6} color="#D4843E" />

        <BackgroundMotes scrollStateRef={scrollStateRef} count={isMobile ? 32 : 85} />
        <HeroDissolveStage
          scrollStateRef={scrollStateRef}
          isMobile={isMobile}
          isRtl={isRtl}
          onReady={onHeroReady}
        />
        <CommerceDataFlowStage
          scrollStateRef={scrollStateRef}
          isMobile={isMobile}
          isRtl={isRtl}
        />
        <Services3DStage
          scrollStateRef={scrollStateRef}
          isMobile={isMobile}
          isRtl={isRtl}
        />
      </Canvas>
    </div>
  );
}
