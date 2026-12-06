import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROJECTS } from '../../data/projects';
import { shutterAudio } from '../../design/shutterAudio';

const POSE_KEYS = ['front', 'arms', 'left', 'right', 'laptop', 'up'];
const POSE_PATHS = {
  front: '/samer/poses/pose-front.webp',
  arms: '/samer/poses/pose-arms.webp',
  left: '/samer/poses/pose-left.webp',
  right: '/samer/poses/pose-right.webp',
  laptop: '/samer/poses/pose-laptop.webp',
  up: '/samer/poses/pose-up.webp',
};

const SHUTTER_Z = [-14, -20, -26, -32, -38];
const WINDOW_Z = [-47, -51.5, -56, -60.5, -65, -69.5, -74, -78.5];

/* --------------------------------------------------------------------------
   1. Wet Dark-Navy Asphalt Street Floor with Orange Light Spill Pools
   -------------------------------------------------------------------------- */
function StreetFloor({ streetStateRef }) {
  const matRef = useRef(null);

  const shader = useMemo(
    () => ({
      uniforms: {
        uTime: { value: 0 },
        uCamZ: { value: 8 },
        uDoorOpen: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uCamZ;
        uniform float uDoorOpen;
        varying vec2 vUv;
        varying vec3 vWorldPos;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        void main() {
          // Deep navy wet asphalt base
          vec3 col = vec3(0.020, 0.039, 0.110);

          // Subtle wet micro-grain sheen
          float g = hash(floor(vWorldPos.xz * 22.0));
          col += vec3(0.008, 0.014, 0.032) * g;

          // Center street architectural guide line
          float centerLine = smoothstep(0.055, 0.01, abs(vWorldPos.x)) * step(0.45, fract(vWorldPos.z * 0.22));
          col += vec3(0.22, 0.25, 0.36) * centerLine * 0.28;

          // Curb edges at x = +-4.5
          float curb = smoothstep(0.18, 0.02, abs(abs(vWorldPos.x) - 4.4));
          col += vec3(0.14, 0.19, 0.34) * curb * 0.45;

          // Warm orange floor spill under open shutters (analytic periodic glow, zero loop overhead)
          float inShutters = step(-41.0, vWorldPos.z) * step(vWorldPos.z, -11.0);
          float cellZ = mod(vWorldPos.z + 14.0, 6.0) - 3.0;
          float sideDist = abs(abs(vWorldPos.x) - 3.4);
          float o = clamp((vWorldPos.z + 14.0 - uCamZ) / 9.0, 0.0, 1.0);
          col += vec3(1.0, 0.357, 0.122) * exp(-(sideDist * sideDist * 0.35 + cellZ * cellZ * 0.22)) * inShutters * o * 0.42;

          // Cold navy streetlight reflections along the avenue
          float lampWave = 0.5 + 0.5 * cos(vWorldPos.z * 0.42);
          float centerSheen = exp(-vWorldPos.x * vWorldPos.x * 0.14);
          col += vec3(0.07, 0.14, 0.34) * lampWave * centerSheen * 0.24;

          // Bright orange doorway spill at finale (z = -90)
          float dDoor = length(vec2(vWorldPos.x * 0.32, (vWorldPos.z + 90.0) * 0.16));
          col += vec3(1.0, 0.42, 0.16) * exp(-dDoor * dDoor * 0.35) * uDoorOpen * 0.95;

          // Distance fog fade to #050A1C
          float fogD = abs(vWorldPos.z - uCamZ);
          float fogFactor = clamp((fogD - 18.0) / 58.0, 0.0, 1.0);
          col = mix(col, vec3(0.020, 0.039, 0.110), fogFactor);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uCamZ.value = state.camera.position.z;
    const p = streetStateRef.current.progress;
    matRef.current.uniforms.uDoorOpen.value = THREE.MathUtils.clamp((p - 0.78) / 0.16, 0, 1);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.0, -45]}>
      <planeGeometry args={[24, 140, 1, 1]} />
      <shaderMaterial ref={matRef} args={[shader]} />
    </mesh>
  );
}

/* --------------------------------------------------------------------------
   2. Architectural Street Pilasters & Overhead Cornice Beams (InstancedMesh)
   -------------------------------------------------------------------------- */
function StreetArchitecture() {
  const pilasterRef = useRef(null);
  const count = 48;

  useEffect(() => {
    if (!pilasterRef.current) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let i = 0; i < 24; i++) {
      const z = 4 - i * 4.4;
      for (const side of [-1, 1]) {
        dummy.position.set(side * 5.65, 2.2, z);
        dummy.scale.set(0.45, 8.6, 0.55);
        dummy.updateMatrix();
        pilasterRef.current.setMatrixAt(idx++, dummy.matrix);
      }
    }
    pilasterRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      <instancedMesh ref={pilasterRef} args={[null, null, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#0A1330" roughness={0.85} metalness={0.2} />
      </instancedMesh>
      {/* Continuous dark navy street side walls behind shutters/windows (roofline leaves sky open for SAMER wordmark) */}
      <mesh position={[-6.05, 0.9, -45]}>
        <boxGeometry args={[0.3, 6.0, 130]} />
        <meshStandardMaterial color="#070E26" roughness={0.95} />
      </mesh>
      <mesh position={[6.05, 0.9, -45]}>
        <boxGeometry args={[0.3, 6.0, 130]} />
        <meshStandardMaterial color="#070E26" roughness={0.95} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   3. 5 Corrugated Roller Shutters (01-05 Services) with Rattle + Warm Spill
   -------------------------------------------------------------------------- */
function RollerShutter({ index, zPos, side }) {
  const doorRef = useRef(null);
  const glowRef = useRef(null);
  const triggeredRef = useRef(false);
  const liftRef = useRef(0);

  const shutterMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uOpen: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uOpen;
          varying vec2 vUv;
          void main() {
            // Corrugated steel slats
            float slat = sin(vUv.y * 92.0);
            float ridge = 0.5 + 0.5 * slat;
            vec3 steelDark = vec3(0.045, 0.082, 0.205);
            vec3 steelLight = vec3(0.115, 0.175, 0.345);
            vec3 col = mix(steelDark, steelLight, ridge);

            // Subtle warm bottom lip reflection when lifting
            float bottomGlow = smoothstep(0.18, 0.0, vUv.y) * uOpen;
            col += vec3(1.0, 0.357, 0.122) * bottomGlow * 0.55;

            // Side vertical guide tracks
            float track = step(0.95, abs(vUv.x - 0.5) * 2.0);
            col = mix(col, vec3(0.02, 0.04, 0.1), track * 0.7);

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    return () => shutterMat.dispose();
  }, [shutterMat]);

  useFrame((state, delta) => {
    const camZ = state.camera.position.z;
    const targetOpen = THREE.MathUtils.clamp((zPos + 13.5 - camZ) / 7.5, 0, 1);

    if (targetOpen > 0.18 && !triggeredRef.current) {
      triggeredRef.current = true;
      shutterAudio.playShutterClatter();
    } else if (targetOpen < 0.05) {
      triggeredRef.current = false;
    }

    liftRef.current = THREE.MathUtils.lerp(liftRef.current, targetOpen, Math.min(1, delta * 5.5));
    const lift = liftRef.current;

    // Mechanical rattle jitter while mid-travel
    const rattle = lift > 0.04 && lift < 0.96 ? Math.sin(state.clock.elapsedTime * 55 + index) * 0.03 : 0;

    if (doorRef.current) {
      // Scale vertically and anchor to top lintel as shutter rolls up
      const scaleY = Math.max(0.14, 1 - lift * 0.86);
      doorRef.current.scale.y = scaleY;
      doorRef.current.position.y = 1.95 - (scaleY * 3.8) / 2 + rattle;
      doorRef.current.material.uniforms.uOpen.value = lift;
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.12 + lift * 0.82;
    }
  });

  const xPos = side * 5.25;
  const rotY = side < 0 ? Math.PI / 2 : -Math.PI / 2;

  return (
    <group position={[xPos, 0, zPos]} rotation={[0, rotY, 0]}>
      {/* Warm orange lit interior storefront behind shutter */}
      <mesh ref={glowRef} position={[0, 0.05, -0.14]}>
        <planeGeometry args={[3.5, 3.75]} />
        <meshBasicMaterial color="#FF5B1F" transparent opacity={0.15} />
      </mesh>

      {/* Dark recessed frame border */}
      <mesh position={[0, 2.02, 0.06]}>
        <boxGeometry args={[3.85, 0.24, 0.28]} />
        <meshStandardMaterial color="#101C45" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* Corrugated rolling shutter door */}
      <mesh ref={doorRef} position={[0, 0.05, 0.02]} material={shutterMat}>
        <planeGeometry args={[3.55, 3.8]} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   4. 8 Curved Shop Windows (VideoTexture max 2 active + WebP poster)
   -------------------------------------------------------------------------- */
function CurvedShopWindow({ project, zPos, side, isVideoActive, isHovered, streetStateRef }) {
  const meshRef = useRef(null);
  const frameRef = useRef(null);
  const [posterTex, setPosterTex] = useState(null);
  const videoTexRef = useRef(null);
  const videoElRef = useRef(null);

  // Load crisp WebP poster texture
  useEffect(() => {
    let disposed = false;
    const loader = new THREE.TextureLoader();
    loader.load(project.media.desktopHero, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      setPosterTex(tex);
    });
    return () => {
      disposed = true;
    };
  }, [project.media.desktopHero]);

  useEffect(() => {
    return () => {
      if (posterTex) posterTex.dispose();
    };
  }, [posterTex]);

  // Manage local WebM video texture ONLY when this window is one of the 2 active ones
  useEffect(() => {
    if (!isVideoActive || !project.media.previewWebm || project.needsRecapture) {
      if (videoElRef.current) {
        videoElRef.current.pause();
      }
      return;
    }

    const video = document.createElement('video');
    video.src = project.media.previewWebm;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.crossOrigin = 'anonymous';
    video.preload = 'auto';
    videoElRef.current = video;

    const tex = new THREE.VideoTexture(video);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;

    video.play().catch(() => {});
    videoTexRef.current = tex;

    return () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      tex.dispose();
      videoElRef.current = null;
      videoTexRef.current = null;
    };
  }, [isVideoActive, project.media.previewWebm, project.needsRecapture]);

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: null },
          uHasMap: { value: 0 },
          uBend: { value: 1.0 },
          uHover: { value: 0.0 },
        },
        vertexShader: `
          uniform float uBend;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec3 pos = position;
            // Concave shop-window curvature along X
            float nx = (uv.x - 0.5) * 2.0;
            pos.z += (1.0 - nx * nx) * 0.34 * uBend;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uHasMap;
          uniform float uHover;
          varying vec2 vUv;
          void main() {
            vec3 col = vec3(0.06, 0.11, 0.25);
            if (uHasMap > 0.5) {
              col = texture2D(uMap, vUv).rgb;
            }
            // Subtle glass sheen + brighten on hover
            float glass = smoothstep(0.0, 0.5, vUv.y) * 0.05;
            col = col * (0.86 + uHover * 0.24) + vec3(0.08, 0.14, 0.28) * glass;

            // Crisp architectural window frame + orange accent rim on hover
            float edgeX = min(vUv.x, 1.0 - vUv.x);
            float edgeY = min(vUv.y, 1.0 - vUv.y);
            float border = 1.0 - smoothstep(0.014, 0.024, min(edgeX, edgeY));
            vec3 rimCol = mix(vec3(0.914, 0.894, 0.847) * 0.45, vec3(1.0, 0.357, 0.122), uHover);
            col = mix(col, rimCol, border);

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    return () => shaderMat.dispose();
  }, [shaderMat]);

  useFrame((_, delta) => {
    const activeTex = videoTexRef.current || posterTex;
    if (meshRef.current) {
      const u = meshRef.current.material.uniforms;
      u.uMap.value = activeTex;
      u.uHasMap.value = activeTex ? 1.0 : 0.0;

      const targetHover = isHovered ? 1.0 : 0.0;
      u.uHover.value = THREE.MathUtils.lerp(u.uHover.value, targetHover, Math.min(1, delta * 7));
      u.uBend.value = THREE.MathUtils.lerp(u.uBend.value, isHovered ? 0.55 : 1.0, Math.min(1, delta * 6));
    }

    // Lean slightly into the street when hovered
    if (frameRef.current) {
      const targetX = side * (isHovered ? 4.45 : 5.05);
      frameRef.current.position.x = THREE.MathUtils.lerp(
        frameRef.current.position.x,
        targetX,
        Math.min(1, delta * 6)
      );
    }

    // Link video playback speed to scroll velocity
    if (videoElRef.current && !videoElRef.current.paused) {
      const vel = Math.abs(streetStateRef.current.velocity || 0);
      const rate = THREE.MathUtils.clamp(0.9 + vel * 0.04, 0.85, 2.2);
      if (Math.abs(videoElRef.current.playbackRate - rate) > 0.08) {
        videoElRef.current.playbackRate = rate;
      }
    }
  });

  const rotY = side < 0 ? Math.PI / 2 - 0.14 : -Math.PI / 2 + 0.14;

  return (
    <group ref={frameRef} position={[side * 5.05, 0.35, zPos]} rotation={[0, rotY, 0]}>
      <mesh ref={meshRef} material={shaderMat}>
        <planeGeometry args={[3.7, 2.65, 24, 2]} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   5. Samer Monochrome Figure in Volumetric Navy Light Cone
   -------------------------------------------------------------------------- */
function SamerFigure3D({ streetStateRef, isRtl, isMobile, hoveredSide }) {
  const groupRef = useRef(null);
  const coneRef = useRef(null);
  const [textures, setTextures] = useState({});
  const currentPoseRef = useRef('front');
  const prevPoseRef = useRef('front');
  const mixRef = useRef(1.0);

  useEffect(() => {
    let disposed = false;
    const loader = new THREE.TextureLoader();
    const loaded = {};
    let remaining = POSE_KEYS.length;

    POSE_KEYS.forEach((key) => {
      loader.load(
        POSE_PATHS[key],
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearFilter;
          loaded[key] = tex;
          remaining--;
          if (remaining === 0) setTextures({ ...loaded });
        },
        undefined,
        () => {
          remaining--;
          if (remaining === 0) setTextures({ ...loaded });
        }
      );
    });

    return () => {
      disposed = true;
      Object.values(loaded).forEach((t) => t.dispose());
    };
  }, []);

  const figureMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTexA: { value: null },
          uTexB: { value: null },
          uMix: { value: 1.0 },
          uHasTex: { value: 0.0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uRimOrange: { value: 0.32 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uTexA;
          uniform sampler2D uTexB;
          uniform float uMix;
          uniform float uHasTex;
          uniform vec2 uPointer;
          uniform float uRimOrange;
          varying vec2 vUv;

          void main() {
            if (uHasTex < 0.5) discard;
            // Subtle depth-parallax UV shift toward center mass
            vec2 centerBias = (vUv - 0.5);
            float weight = clamp(1.0 - length(centerBias) * 1.25, 0.0, 1.0);
            vec2 uv = clamp(vUv + uPointer * 0.014 * weight, 0.002, 0.998);

            vec4 ca = texture2D(uTexA, uv);
            vec4 cb = texture2D(uTexB, uv);
            vec4 c = mix(ca, cb, uMix);
            if (c.a < 0.04) discard;

            // High-contrast monochrome with sculpted facial clarity, deep navy shadows & bone highlights
            float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
            // Lift midtones gently so glasses, eyes, and beard read crisply
            float lifted = pow(clamp(lum * 1.38, 0.0, 1.0), 0.78);
            float contrast = smoothstep(0.04, 0.88, lifted);
            vec3 navyShadow = vec3(0.032, 0.062, 0.165);
            vec3 boneLight = vec3(0.945, 0.922, 0.875);
            vec3 col = mix(navyShadow, boneLight, contrast);

            // Cold top-down streetlight sculpting on head, brow, and shoulders
            float topKey = smoothstep(0.38, 0.94, vUv.y);
            col += vec3(0.14, 0.22, 0.42) * topKey * (0.22 + lifted * 0.42);

            // Crisp warm #FF5B1F rim spill on outer silhouette edge
            float edgeBand = smoothstep(0.92, 0.28, c.a) * 0.85 + smoothstep(0.28, 0.52, abs(vUv.x - 0.5)) * 0.25;
            col += vec3(1.0, 0.357, 0.122) * edgeBand * uRimOrange * (0.4 + lifted * 0.6);

            gl_FragColor = vec4(col, c.a);
          }
        `,
      }),
    []
  );

  const coneMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uOrangeMix: { value: 0.0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uOrangeMix;
          varying vec2 vUv;
          void main() {
            float vertical = smoothstep(0.0, 0.72, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
            float radial = sin(vUv.x * 3.14159);
            vec3 coldPool = vec3(0.12, 0.24, 0.55);
            vec3 warmPool = vec3(1.0, 0.36, 0.12);
            vec3 col = mix(coldPool, warmPool, uOrangeMix * 0.45);
            gl_FragColor = vec4(col, vertical * radial * 0.18);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    return () => {
      figureMat.dispose();
      coneMat.dispose();
    };
  }, [figureMat, coneMat]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const s = streetStateRef.current;
    const p = s.progress;
    const rtlSign = isRtl ? -1 : 1;

    // Choose target pose per chapter + hovered window direction
    let desired = 'front';
    if (p > 0.16 && p <= 0.42) desired = 'arms';
    else if (p > 0.42 && p <= 0.72) {
      if (hoveredSide < 0) desired = 'left';
      else if (hoveredSide > 0) desired = 'right';
      else desired = Math.floor((p - 0.42) * 26) % 2 === 0 ? 'left' : 'right';
    } else if (p > 0.72 && p <= 0.85) desired = 'laptop';
    else if (p > 0.85) desired = 'up';

    if (desired !== currentPoseRef.current && textures[desired]) {
      prevPoseRef.current = currentPoseRef.current;
      currentPoseRef.current = desired;
      mixRef.current = 0;
    }

    mixRef.current = Math.min(1, mixRef.current + delta * 3.2);
    const texA = textures[prevPoseRef.current] || textures.front || null;
    const texB = textures[currentPoseRef.current] || textures.front || null;

    figureMat.uniforms.uTexA.value = texA;
    figureMat.uniforms.uTexB.value = texB;
    figureMat.uniforms.uMix.value = mixRef.current;
    figureMat.uniforms.uHasTex.value = texB ? 1.0 : 0.0;
    figureMat.uniforms.uPointer.value.lerp(
      new THREE.Vector2(s.pointerX, s.pointerY),
      Math.min(1, delta * 6)
    );

    const inShuttersOrFinale = (p > 0.14 && p < 0.44) || p > 0.82 ? 0.68 : 0.34;
    figureMat.uniforms.uRimOrange.value = THREE.MathUtils.lerp(
      figureMat.uniforms.uRimOrange.value,
      inShuttersOrFinale,
      Math.min(1, delta * 4)
    );
    coneMat.uniforms.uOrangeMix.value = THREE.MathUtils.lerp(
      coneMat.uniforms.uOrangeMix.value,
      p > 0.82 ? 1.0 : p > 0.15 && p < 0.44 ? 0.45 : 0.0,
      Math.min(1, delta * 3)
    );

    // Choreograph Samer's position relative to the camera down the street
    const camZ = state.camera.position.z;
    const heroOffsetX =
      p < 0.15
        ? (isMobile ? 0.55 : 1.15) * rtlSign
        : p < 0.42
        ? (isMobile ? -0.35 : -0.95) * rtlSign
        : p > 0.72 && p <= 0.85
        ? (isMobile ? 0.4 : 1.25) * rtlSign
        : 0.0;
    const targetZ = p > 0.86 ? -84.0 : camZ - 5.1;
    const targetY = p > 0.86 ? -0.2 : -0.18 + Math.sin(state.clock.elapsedTime * 1.1) * 0.04;

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      heroOffsetX,
      Math.min(1, delta * 4)
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      Math.min(1, delta * 5)
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      Math.min(1, delta * 8)
    );

    // Subtle head/body yaw toward cursor or hovered window
    const lookBias = hoveredSide !== 0 ? hoveredSide * 0.18 : s.pointerX * 0.12;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -lookBias,
      Math.min(1, delta * 5)
    );
  });

  return (
    <group ref={groupRef} position={[1.15, -0.18, 2.9]}>
      {/* Volumetric cold-navy light cone behind figure */}
      <mesh ref={coneRef} position={[0, 1.35, -0.45]} material={coneMat}>
        <coneGeometry args={[2.35, 6.2, 24, 1, true]} />
      </mesh>
      {/* Samer high-contrast monochrome cutout plane */}
      <mesh material={figureMat}>
        <planeGeometry args={[2.45, 4.38]} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   6. Chapter 6 Bright Orange Doorway Finale
   -------------------------------------------------------------------------- */
function FinaleDoorway({ streetStateRef }) {
  const doorShutterRef = useRef(null);

  useFrame((_, delta) => {
    if (!doorShutterRef.current) return;
    const p = streetStateRef.current.progress;
    const open = THREE.MathUtils.clamp((p - 0.8) / 0.14, 0, 1);
    const scaleY = Math.max(0.08, 1 - open * 0.92);
    doorShutterRef.current.scale.y = THREE.MathUtils.lerp(
      doorShutterRef.current.scale.y,
      scaleY,
      Math.min(1, delta * 5)
    );
    doorShutterRef.current.position.y = 3.2 - (doorShutterRef.current.scale.y * 5.2) / 2;
  });

  return (
    <group position={[0, 0, -91]}>
      {/* Bright glowing doorway interior */}
      <mesh position={[0, 0.6, -0.25]}>
        <planeGeometry args={[5.4, 5.2]} />
        <meshBasicMaterial color="#FF5B1F" />
      </mesh>
      <mesh position={[0, 0.6, -0.15]}>
        <planeGeometry args={[3.6, 4.4]} />
        <meshBasicMaterial color="#E9E4D8" transparent opacity={0.82} />
      </mesh>
      {/* Final wide roller shutter lifting away */}
      <mesh ref={doorShutterRef} position={[0, 0.6, 0.05]}>
        <planeGeometry args={[5.6, 5.2]} />
        <meshStandardMaterial color="#0A1330" roughness={0.65} metalness={0.35} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   7. Night Street Dust / Mist Motes
   -------------------------------------------------------------------------- */
function StreetParticles({ isMobile }) {
  const pointsRef = useRef(null);
  const count = isMobile ? 80 : 220;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution (React 19 pure render)
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.346) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      arr[i * 3] = (r1 - 0.5) * 10.5;
      arr[i * 3 + 1] = -1.6 + r2 * 6.8;
      arr[i * 3 + 2] = 6 - r3 * 100;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.14;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#E9E4D8" size={0.045} transparent opacity={0.32} sizeAttenuation />
    </points>
  );
}

/* --------------------------------------------------------------------------
   8. Camera Spline Rig + Active-2-Video Coordinator
   -------------------------------------------------------------------------- */
function StreetWorld({ streetStateRef, isRtl, isMobile, hoveredProjectSlug }) {
  const [activeVideoIndices, setActiveVideoIndices] = useState([0, 1]);
  const lastActiveKeyRef = useRef('0,1');

  const hoveredIndex = useMemo(
    () => PROJECTS.findIndex((p) => p.slug === hoveredProjectSlug),
    [hoveredProjectSlug]
  );

  const rtlSign = isRtl ? -1 : 1;
  const hoveredSide = hoveredIndex >= 0 ? (hoveredIndex % 2 === 0 ? -1 : 1) * rtlSign : 0;

  useFrame((state, delta) => {
    const cam = state.camera;
    const s = streetStateRef.current;
    const p = THREE.MathUtils.clamp(s.progress, 0, 1);

    // Camera spline down the street (z: +8 -> -82), then crane up & back at finale (p > 0.85)
    let targetZ = 8 - p * 96;
    let targetY = 0.72 + Math.sin(p * Math.PI * 10) * 0.06;
    let targetX = s.pointerX * 0.35 * rtlSign;
    let lookZ = targetZ - 14;
    let lookY = 0.42 + s.pointerY * 0.16;

    if (p > 0.85) {
      const fin = THREE.MathUtils.clamp((p - 0.85) / 0.15, 0, 1);
      const ease = fin * fin * (3 - 2 * fin);
      targetZ = THREE.MathUtils.lerp(-73.6, -54.0, ease);
      targetY = THREE.MathUtils.lerp(0.72, 12.2, ease);
      lookZ = -84.0;
      lookY = THREE.MathUtils.lerp(0.42, -1.2, ease);
    }

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetX, Math.min(1, delta * 5));
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetY, Math.min(1, delta * 5));
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, targetZ, Math.min(1, delta * 6.5));
    cam.lookAt(0, lookY, lookZ);

    // Update at-most-2 active videos nearest to camera when in Work chapter
    if (p > 0.36 && p < 0.82) {
      const dists = WINDOW_Z.map((wz, idx) => ({ idx, d: Math.abs(wz - cam.position.z) }));
      dists.sort((a, b) => a.d - b.d);
      const pair = [dists[0].idx, dists[1].idx];
      const key = `${pair[0]},${pair[1]}`;
      if (key !== lastActiveKeyRef.current) {
        lastActiveKeyRef.current = key;
        setActiveVideoIndices(pair);
      }
    } else if (lastActiveKeyRef.current !== 'none') {
      lastActiveKeyRef.current = 'none';
      setActiveVideoIndices([]);
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#050A1C', 0.026]} />

      <ambientLight intensity={0.45} color="#4A64A8" />
      <directionalLight position={[0, 12, 10]} intensity={0.85} color="#9BB6F0" />
      <pointLight position={[0, 3, -24]} intensity={2.4} distance={24} color="#FF5B1F" />
      <pointLight position={[0, 3, -62]} intensity={1.8} distance={28} color="#4B72D6" />
      <pointLight position={[0, 4, -89]} intensity={4.0} distance={30} color="#FF5B1F" />

      <StreetFloor streetStateRef={streetStateRef} />
      <StreetArchitecture />

      {/* 5 Roller Shutters (01-05 Services) */}
      {SHUTTER_Z.map((zPos, i) => (
        <RollerShutter
          key={zPos}
          index={i}
          zPos={zPos}
          side={(i % 2 === 0 ? -1 : 1) * rtlSign}
          streetStateRef={streetStateRef}
        />
      ))}

      {/* 8 Curved Shop Windows (Selected Work) */}
      {PROJECTS.map((project, i) => (
        <CurvedShopWindow
          key={project.slug}
          project={project}
          index={i}
          zPos={WINDOW_Z[i]}
          side={(i % 2 === 0 ? -1 : 1) * rtlSign}
          isVideoActive={activeVideoIndices.includes(i)}
          isHovered={hoveredProjectSlug === project.slug}
          streetStateRef={streetStateRef}
        />
      ))}

      <SamerFigure3D
        streetStateRef={streetStateRef}
        isRtl={isRtl}
        isMobile={isMobile}
        hoveredSide={hoveredSide}
      />

      <FinaleDoorway streetStateRef={streetStateRef} />
      <StreetParticles isMobile={isMobile} />
    </>
  );
}

export default function ShutterStreetCanvas({ streetStateRef, isRtl, hoveredProjectSlug }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div className="ss-canvas-wrap" aria-hidden="true">
      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.5]}
        camera={{ fov: 46, near: 0.1, far: 160, position: [0, 0.72, 8] }}
        gl={{
          antialias: false,
          powerPreference: 'high-performance',
          alpha: true,
          stencil: false,
        }}
      >
        <StreetWorld
          streetStateRef={streetStateRef}
          isRtl={isRtl}
          isMobile={isMobile}
          hoveredProjectSlug={hoveredProjectSlug}
        />
      </Canvas>
    </div>
  );
}
