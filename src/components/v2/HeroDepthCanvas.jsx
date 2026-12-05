import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MOTION } from '../../design/motion';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform sampler2D uDepthMap;
  uniform vec2 uPointer;
  uniform float uStrength;
  uniform float uTime;
  uniform vec3 uRimColor;

  varying vec2 vUv;

  void main() {
    float depth = texture2D(uDepthMap, vUv).r;
    // Depth-driven UV parallax (closer areas shift more)
    vec2 displacedUv = vUv + uPointer * (depth - 0.35) * uStrength;
    displacedUv = clamp(displacedUv, 0.002, 0.998);

    vec4 tex = texture2D(uTexture, displacedUv);
    if (tex.a < 0.02) discard;

    // Subtle copper rim illumination on right silhouette edge (excluded from bottom fade)
    float edgeMask = smoothstep(0.05, 0.45, tex.a) * (1.0 - smoothstep(0.55, 0.98, tex.a));
    float sideBias = smoothstep(0.35, 0.85, vUv.x) * smoothstep(0.18, 0.34, vUv.y);
    float shimmer = 0.85 + 0.15 * sin(uTime * 1.1 + vUv.y * 4.0);
    vec3 finalColor = tex.rgb + uRimColor * edgeMask * sideBias * 0.55 * shimmer;

    // Subtle warm atmospheric lift at top-right edge
    gl_FragColor = vec4(finalColor, tex.a);
  }
`;

function PortraitDepthPlane({ textureUrl, depthUrl, pointerRef, isRtl, onReady }) {
  const meshRef = useRef();
  const materialRef = useRef();
  const smoothPointer = useRef(new THREE.Vector2(0, 0));
  const [textures, setTextures] = useState(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    Promise.all([
      loader.loadAsync(textureUrl),
      loader.loadAsync(depthUrl),
    ])
      .then(([colorTex, depthTex]) => {
        if (!active) {
          colorTex.dispose();
          depthTex.dispose();
          return;
        }
        colorTex.colorSpace = THREE.SRGBColorSpace;
        colorTex.minFilter = THREE.LinearFilter;
        colorTex.magFilter = THREE.LinearFilter;
        depthTex.minFilter = THREE.LinearFilter;
        depthTex.magFilter = THREE.LinearFilter;
        setTextures({ colorTex, depthTex });
        if (onReady) onReady();
      })
      .catch(() => {
        // Keep static fallback visible if texture fails
      });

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
      uPointer: { value: new THREE.Vector2(0, 0) },
      uStrength: { value: MOTION.parallax.heroDepthStrength },
      uTime: { value: 0 },
      uRimColor: { value: new THREE.Color('#D4843E') },
    };
  }, [textures]);

  useFrame((state) => {
    if (!uniforms) return;
    const rtlSign = isRtl ? -1 : 1;
    const targetX = (pointerRef.current?.x || 0) * rtlSign;
    const targetY = pointerRef.current?.y || 0;

    smoothPointer.current.x += (targetX - smoothPointer.current.x) * MOTION.parallax.damping;
    smoothPointer.current.y += (targetY - smoothPointer.current.y) * MOTION.parallax.damping;

    if (materialRef.current) {
      materialRef.current.uniforms.uPointer.value.copy(smoothPointer.current);
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }

    if (meshRef.current) {
      meshRef.current.rotation.y = smoothPointer.current.x * MOTION.parallax.heroTiltMaxRad;
      meshRef.current.rotation.x = -smoothPointer.current.y * (MOTION.parallax.heroTiltMaxRad * 0.7);
    }
  });

  if (!uniforms) return null;

  // 4:5 aspect ratio matching 1024x1280 portrait
  return (
    <mesh ref={meshRef} position={[0, -0.08, 0]}>
      <planeGeometry args={[3.2, 4.0, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function AmbientCopperMotes({ count = 90, pointerRef }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution (no flicker)
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 45.164) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 6.5;
      arr[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 5.2;
      arr[i * 3 + 2] = -0.8 - (s3 - Math.floor(s3)) * 2.2;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.018 + (pointerRef.current?.x || 0) * 0.04;
    pointsRef.current.rotation.x = (pointerRef.current?.y || 0) * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#D4843E"
        size={0.024}
        transparent
        opacity={0.42}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroDepthCanvas({ isMobile, isRtl, pointerRef, onReady }) {
  const textureUrl = isMobile
    ? '/samer/poses/hero-placeholder-mobile.webp'
    : '/samer/poses/hero-placeholder.webp';
  const depthUrl = '/samer/poses/hero-placeholder-depth.webp';

  return (
    <div className="w-full h-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        gl={{
          alpha: true,
          antialias: !isMobile,
          powerPreference: 'high-performance',
        }}
      >
        <AmbientCopperMotes count={isMobile ? 36 : 95} pointerRef={pointerRef} />
        <PortraitDepthPlane
          textureUrl={textureUrl}
          depthUrl={depthUrl}
          pointerRef={pointerRef}
          isRtl={isRtl}
          onReady={onReady}
        />
      </Canvas>
    </div>
  );
}
