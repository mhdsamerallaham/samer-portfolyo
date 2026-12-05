import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Color, LinearFilter, SRGBColorSpace, TextureLoader, Vector2 } from 'three';

const CARD_VERTEX = /* glsl */ `
  uniform float uHover;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    // Subtle sculptural wave on hover
    float wave = sin(uv.x * 5.0 + uTime * 2.4) * cos(uv.y * 4.0 + uTime * 1.8) * 0.045 * uHover;
    pos.z += wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CARD_FRAGMENT = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uActive;
  uniform float uTime;
  uniform vec3 uAccent;
  varying vec2 vUv;

  void main() {
    // Subtle hover distortion & micro RGB-split reveal
    vec2 uv = vUv;
    float ripple = sin(uv.y * 10.0 + uTime * 3.0) * 0.006 * uHover;
    vec2 rUv = clamp(uv + vec2(ripple + 0.004 * uHover, 0.0), 0.002, 0.998);
    vec2 gUv = clamp(uv + vec2(ripple * 0.5, 0.0), 0.002, 0.998);
    vec2 bUv = clamp(uv + vec2(-ripple - 0.004 * uHover, 0.0), 0.002, 0.998);

    float r = texture2D(uTexture, rUv).r;
    float g = texture2D(uTexture, gUv).g;
    float b = texture2D(uTexture, bUv).b;
    vec3 col = vec3(r, g, b);

    // Dim inactive background cards slightly for clear focal hierarchy
    float brightness = mix(0.55, 1.0, uActive) + 0.08 * uHover;
    col *= brightness;

    // Fine 1px brand-colored edge frame
    float borderX = step(vUv.x, 0.012) + step(0.988, vUv.x);
    float borderY = step(vUv.y, 0.018) + step(0.982, vUv.y);
    float border = clamp(borderX + borderY, 0.0, 1.0);
    col = mix(col, uAccent, border * mix(0.22, 0.85, max(uActive, uHover)));

    gl_FragColor = vec4(col, 1.0);
  }
`;

function ProjectMonitorCard({ project, index, activeIndex, total, isRtl, onSelect }) {
  const groupRef = useRef();
  const matRef = useRef();
  const [texture, setTexture] = useState(null);
  const [hovered, setHovered] = useState(false);
  const hoverSmooth = useRef(0);
  const activeSmooth = useRef(index === activeIndex ? 1 : 0);

  const isActive = index === activeIndex;

  useEffect(() => {
    let mounted = true;
    const loader = new TextureLoader();
    loader
      .loadAsync(project.media.desktopHero)
      .then((tex) => {
        if (!mounted) {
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
      mounted = false;
    };
  }, [project.media.desktopHero]);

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
      uTime: { value: 0 },
      uAccent: { value: new Color(project.brandPrimary || '#D4843E') },
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texture, project.brandPrimary]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const rtlSign = isRtl ? -1 : 1;
    const offset = index - activeIndex;
    const clampedOffset = Math.max(-3, Math.min(3, offset));

    const targetX = clampedOffset * 2.55 * rtlSign;
    const targetZ = -Math.abs(clampedOffset) * 1.15 + (hovered && isActive ? 0.16 : 0);
    const targetRotY = -clampedOffset * 0.24 * rtlSign;
    const targetScale = isActive ? 1.04 : Math.max(0.76, 0.9 - Math.abs(clampedOffset) * 0.06);

    groupRef.current.position.x += (targetX - groupRef.current.position.x) * (1 - Math.exp(-7 * dt));
    groupRef.current.position.z += (targetZ - groupRef.current.position.z) * (1 - Math.exp(-7 * dt));
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * (1 - Math.exp(-7 * dt));
    const s = groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * (1 - Math.exp(-7 * dt));
    groupRef.current.scale.set(s, s, 1);

    hoverSmooth.current += ((hovered ? 1 : 0) - hoverSmooth.current) * (1 - Math.exp(-10 * dt));
    activeSmooth.current += ((isActive ? 1 : 0) - activeSmooth.current) * (1 - Math.exp(-8 * dt));

    if (matRef.current) {
      matRef.current.uniforms.uHover.value = hoverSmooth.current;
      matRef.current.uniforms.uActive.value = activeSmooth.current;
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  if (!uniforms || total === 0) return null;

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* 16:10 Monitor Surface */}
      <mesh>
        <planeGeometry args={[3.2, 2.0, 24, 16]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={CARD_VERTEX}
          fragmentShader={CARD_FRAGMENT}
          uniforms={uniforms}
        />
      </mesh>
    </group>
  );
}

function CameraRig({ pointerRef }) {
  const smooth = useRef(new Vector2(0, 0));
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smooth.current.x += ((pointerRef.current?.x || 0) - smooth.current.x) * (1 - Math.exp(-5 * dt));
    smooth.current.y += ((pointerRef.current?.y || 0) - smooth.current.y) * (1 - Math.exp(-5 * dt));
    state.camera.position.x = smooth.current.x * 0.28;
    state.camera.position.y = smooth.current.y * 0.14;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function ProjectsScene3D({ projects, activeIndex, isRtl, pointerRef, onSelect }) {
  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <div className="w-full h-full" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.4], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <CameraRig pointerRef={pointerRef} />
        {projects.map((proj, idx) => (
          <ProjectMonitorCard
            key={proj.slug}
            project={proj}
            index={idx}
            activeIndex={activeIndex}
            total={projects.length}
            isRtl={isRtl}
            onSelect={onSelect}
          />
        ))}
      </Canvas>
    </div>
  );
}
