import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROJECTS } from '../../data/projects';

const POSE_KEYS = ['front', 'arms', 'left', 'right', 'laptop', 'up'];
const POSE_PATHS = {
  front: '/samer/poses/pose-front.webp',
  arms: '/samer/poses/pose-arms.webp',
  left: '/samer/poses/pose-left.webp',
  right: '/samer/poses/pose-right.webp',
  laptop: '/samer/poses/pose-laptop.webp',
  up: '/samer/poses/pose-up.webp',
};
const POSE_DEPTH_PATHS = {
  front: '/samer/poses/pose-front-depth.webp',
  arms: '/samer/poses/pose-arms-depth.webp',
  left: '/samer/poses/pose-left-depth.webp',
  right: '/samer/poses/pose-right-depth.webp',
  laptop: '/samer/poses/pose-laptop-depth.webp',
  up: '/samer/poses/pose-up-depth.webp',
};

const SHUTTER_Z = [-14, -20, -26, -32, -38];
const WINDOW_Z = [-47, -51.5, -56, -60.5, -65, -69.5, -74, -78.5];

/* --------------------------------------------------------------------------
   Procedural Crisp VS Code IDE Texture (animated via UV scroll in shader)
   Replaces flat single-color planes inside shutters & Finale doorway!
   -------------------------------------------------------------------------- */
function createVSCodeTexture(variant = 'finale') {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  // VS Code Dark+ / Softinity Navy background
  ctx.fillStyle = '#090F24';
  ctx.fillRect(0, 0, 1024, 768);

  // Subtle editor grid lines
  ctx.strokeStyle = 'rgba(233, 228, 216, 0.04)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 768; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Left Explorer Sidebar
  ctx.fillStyle = '#060B1B';
  ctx.fillRect(0, 44, 210, 680);
  ctx.strokeStyle = 'rgba(233, 228, 216, 0.14)';
  ctx.beginPath();
  ctx.moveTo(210, 44);
  ctx.lineTo(210, 724);
  ctx.stroke();

  // Top Titlebar & Tabs
  ctx.fillStyle = '#0D1633';
  ctx.fillRect(0, 0, 1024, 44);
  const dots = ['#FF5F56', '#FFBD2E', '#27C93F'];
  dots.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(24 + i * 20, 22, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  const tabs =
    variant === 'finale'
      ? ['samer-engine.tsx', 'shopify-sync.ts', 'ikas-cro.ts', 'geo-schema.json']
      : ['storefront.tsx', 'inventory-api.ts', 'checkout.ts'];

  let tabX = 110;
  tabs.forEach((name, idx) => {
    const w = 175;
    ctx.fillStyle = idx === 0 ? '#090F24' : '#0B132B';
    ctx.fillRect(tabX, 6, w, 38);
    if (idx === 0) {
      ctx.fillStyle = '#FF5B1F';
      ctx.fillRect(tabX, 6, w, 3);
    }
    ctx.fillStyle = idx === 0 ? '#E9E4D8' : '#7E8FB5';
    ctx.font = 'bold 14px Consolas, monospace';
    ctx.fillText(name, tabX + 16, 29);
    tabX += w + 4;
  });

  // Sidebar File Tree
  const tree = [
    'EXPLORER',
    '▾ SAMER.LIFE',
    '  ▾ src/',
    '    ▸ shopify/',
    '    ▸ ikas/',
    '    ▸ components/',
    '    • storefront.tsx',
    '    • checkout-cro.ts',
    '    • stock-sync.ts',
    '  ▾ api/',
    '    • erp-webhook.ts',
    '    • geo-index.ts',
    '  • package.json',
    '  • vite.config.js',
  ];
  tree.forEach((item, i) => {
    ctx.fillStyle = i === 0 ? '#FF5B1F' : item.includes('storefront') ? '#E9E4D8' : '#8596BE';
    ctx.font = i === 0 ? 'bold 12px Consolas, monospace' : '14px Consolas, monospace';
    ctx.fillText(item, 18, 76 + i * 28);
  });

  // Syntax-Highlighted Code Lines
  const codeLines = [
    [['import ', '#FF5B1F'], ['{ Storefront, SyncEngine } ', '#E9E4D8'], ['from ', '#FF5B1F'], ["'@softinity/commerce';", '#7CE38B']],
    [['import ', '#FF5B1F'], ['{ optimizeCheckout, trackCWV } ', '#E9E4D8'], ['from ', '#FF5B1F'], ["'./cro-pipeline';", '#7CE38B']],
    [['', '#E9E4D8']],
    [['export const ', '#6CB6FF'], ['samerArchitecture ', '#FFD580'], ['= ', '#E9E4D8'], ['async ', '#FF5B1F'], ['(brand: BrandConfig) => {', '#E9E4D8']],
    [['  const ', '#6CB6FF'], ['store ', '#E9E4D8'], ['= ', '#E9E4D8'], ['await ', '#FF5B1F'], ['Storefront.boot({', '#FFD580']],
    [['    platform: ', '#9DB2E6'], ["brand.stack, // 'Shopify' | 'İKAS' | 'React SPA'", '#6A7B9E']],
    [['    locales: ', '#9DB2E6'], ["['TR', 'EN', 'AR'],", '#7CE38B']],
    [['    mobileLCP: ', '#9DB2E6'], ["'< 1.1s',", '#7CE38B']],
    [['    conversionLift: ', '#9DB2E6'], ["'+35%',", '#FF5B1F']],
    [['  });', '#E9E4D8']],
    [['', '#E9E4D8']],
    [['  await ', '#FF5B1F'], ['SyncEngine.connectERP({', '#FFD580']],
    [['    warehouse: ', '#9DB2E6'], ["'Istanbul-Fatih-Hub',", '#7CE38B']],
    [['    realtimeStock: ', '#9DB2E6'], ['true,', '#FF5B1F']],
    [['    zeroOversell: ', '#9DB2E6'], ['true,', '#FF5B1F']],
    [['  });', '#E9E4D8']],
    [['', '#E9E4D8']],
    [['  const ', '#6CB6FF'], ['vitals ', '#E9E4D8'], ['= ', '#E9E4D8'], ['await ', '#FF5B1F'], ['trackCWV(store.url);', '#FFD580']],
    [['  return ', '#FF5B1F'], ['optimizeCheckout(store, { geoSchema: true, speed: vitals });', '#E9E4D8']],
    [['};', '#E9E4D8']],
  ];

  const startY = 82;
  const lineH = 27;
  for (let i = 0; i < 20; i++) {
    const line = codeLines[i % codeLines.length];
    const y = startY + i * lineH;
    ctx.fillStyle = '#4B5B82';
    ctx.font = '14px Consolas, monospace';
    ctx.fillText(String(i + 1).padStart(2, '0'), 228, y);

    if (i === 8 || i === 13) {
      ctx.fillStyle = 'rgba(255, 91, 31, 0.14)';
      ctx.fillRect(256, y - 18, 740, 24);
    }

    let x = 264;
    line.forEach(([text, color]) => {
      ctx.fillStyle = color;
      ctx.font = '15px Consolas, monospace';
      ctx.fillText(text, x, y);
      x += ctx.measureText(text).width;
    });
  }

  // Bottom Terminal Panel
  ctx.fillStyle = '#060A18';
  ctx.fillRect(210, 622, 814, 102);
  ctx.strokeStyle = 'rgba(255, 91, 31, 0.55)';
  ctx.beginPath();
  ctx.moveTo(210, 622);
  ctx.lineTo(1024, 622);
  ctx.stroke();

  ctx.fillStyle = '#FF5B1F';
  ctx.font = 'bold 13px Consolas, monospace';
  ctx.fillText('TERMINAL  //  SOFTINITY BUILD ENGINE', 228, 646);
  ctx.fillStyle = '#7CE38B';
  ctx.font = '14px Consolas, monospace';
  ctx.fillText('✓ Shopify & İKAS storefront compiled in 420ms  |  Core Web Vitals: 96/100', 228, 676);
  ctx.fillStyle = '#E9E4D8';
  ctx.fillText('➜ Ready: https://samer.life  (TR · EN · AR)  |  Istanbul 41.0186° N', 228, 702);

  // Status Bar
  ctx.fillStyle = '#FF5B1F';
  ctx.fillRect(0, 724, 1024, 44);
  ctx.fillStyle = '#050A1C';
  ctx.font = 'bold 14px Consolas, monospace';
  ctx.fillText('main*  |  TypeScript React  |  UTF-8  |  SOFTINITY STUDIO', 20, 751);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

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

          // Center street architectural guide line + side curb light strips
          float centerLine = smoothstep(0.065, 0.01, abs(vWorldPos.x)) * step(0.42, fract(vWorldPos.z * 0.22));
          col += vec3(0.32, 0.42, 0.68) * centerLine * 0.48;

          // Glowing wet curb edges at x = +-4.4
          float curb = smoothstep(0.22, 0.02, abs(abs(vWorldPos.x) - 4.4));
          col += vec3(0.22, 0.34, 0.62) * curb * 0.65;

          // Warm orange floor spill under open shutters (analytic periodic glow, zero loop overhead)
          float inShutters = step(-41.0, vWorldPos.z) * step(vWorldPos.z, -11.0);
          float cellZ = mod(vWorldPos.z + 14.0, 6.0) - 3.0;
          float sideDist = abs(abs(vWorldPos.x) - 3.4);
          float o = clamp((vWorldPos.z + 14.0 - uCamZ) / 9.0, 0.0, 1.0);
          col += vec3(1.0, 0.357, 0.122) * exp(-(sideDist * sideDist * 0.32 + cellZ * cellZ * 0.20)) * inShutters * (0.25 + o * 0.75) * 0.58;

          // Cold navy streetlight reflections along the avenue
          float lampWave = 0.5 + 0.5 * cos(vWorldPos.z * 0.42);
          float centerSheen = exp(-vWorldPos.x * vWorldPos.x * 0.14);
          col += vec3(0.11, 0.22, 0.50) * lampWave * centerSheen * 0.38;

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
        <meshBasicMaterial color="#0A1330" />
      </instancedMesh>
      {/* Continuous dark navy street side walls behind shutters/windows (roofline leaves sky open for SAMER wordmark) */}
      <mesh position={[-6.05, 0.9, -45]}>
        <boxGeometry args={[0.3, 6.0, 130]} />
        <meshBasicMaterial color="#070E26" />
      </mesh>
      <mesh position={[6.05, 0.9, -45]}>
        <boxGeometry args={[0.3, 6.0, 130]} />
        <meshBasicMaterial color="#070E26" />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   3. 5 Open VS Code IDE Displays (01-05 Services) — zero blue flaps!
   -------------------------------------------------------------------------- */
function CodeDisplayWindow({ index, zPos, side, codeTex, isMobile }) {
  const screenRef = useRef(null);

  const codeScreenMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: null },
          uTime: { value: 0 },
          uFocus: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uTime;
          uniform float uFocus;
          varying vec2 vUv;
          void main() {
            vec2 uv = vUv;
            if (uv.y < 0.88 && uv.y > 0.16) {
              uv.y = fract(uv.y - uTime * 0.055);
            }
            vec3 col = texture2D(uMap, uv).rgb;
            float scan = 0.95 + 0.05 * sin(vUv.y * 180.0);
            float edge = 1.0 - smoothstep(0.018, 0.036, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
            col = col * scan * (0.85 + uFocus * 0.35) + vec3(1.0, 0.357, 0.122) * edge * 0.92;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    return () => {
      codeScreenMat.dispose();
    };
  }, [codeScreenMat]);

  useFrame((state, delta) => {
    if (!screenRef.current) return;
    const camZ = state.camera.position.z;
    const dist = zPos - (camZ - 8.0);
    const focus = Math.exp(-(dist * dist) / 28.0);
    const u = screenRef.current.material.uniforms;
    u.uMap.value = codeTex;
    u.uTime.value = state.clock.elapsedTime + index * 1.7;
    u.uFocus.value = THREE.MathUtils.lerp(u.uFocus.value, focus, Math.min(1, delta * 5));
  });

  const xPos = side * (isMobile ? 3.1 : 5.2);
  const rotY = side < 0 ? Math.PI / 2 - 0.16 : -Math.PI / 2 + 0.16;

  return (
    <group position={[xPos, isMobile ? 0.65 : 0.2, zPos]} rotation={[0, rotY, 0]} scale={isMobile ? 0.78 : 1}>
      <mesh ref={screenRef} material={codeScreenMat}>
        <planeGeometry args={[3.65, 3.6]} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   4. 8 Curved Shop Windows — Zero-Freeze Staggered Texture Load + Shader Scroll
   -------------------------------------------------------------------------- */
function CurvedShopWindow({ project, index, zPos, side, isHovered, isMobile }) {
  const meshRef = useRef(null);
  const frameRef = useRef(null);
  const [pageTex, setPageTex] = useState(null);
  const [aspectRatio, setAspectRatio] = useState(2.5);

  // Stagger lightweight 512px 3d-strip.webp loading (8x less VRAM, zero GPU upload stalls!)
  useEffect(() => {
    let disposed = false;
    const src =
      !project.needsRecapture && project.media.desktopFull
        ? `/projects/${project.slug}/3d-strip.webp`
        : project.media.desktopHero;

    const timer = setTimeout(() => {
      if (disposed) return;
      const loader = new THREE.TextureLoader();
      loader.load(src, (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        const img = tex.image;
        if (img && img.width && img.height) {
          setAspectRatio(img.height / img.width);
        }
        setPageTex(tex);
      });
    }, 320 + index * 180);

    return () => {
      disposed = true;
      clearTimeout(timer);
    };
  }, [project.slug, project.media.desktopFull, project.media.desktopHero, project.needsRecapture, index]);

  useEffect(() => {
    return () => {
      if (pageTex) pageTex.dispose();
    };
  }, [pageTex]);

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: null },
          uHasMap: { value: 0 },
          uBend: { value: 1.0 },
          uHover: { value: 0.0 },
          uTime: { value: 0.0 },
          uWindowFrac: { value: 0.35 },
        },
        vertexShader: `
          uniform float uBend;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float nx = (uv.x - 0.5) * 2.0;
            pos.z += (1.0 - nx * nx) * 0.34 * uBend;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uHasMap;
          uniform float uHover;
          uniform float uTime;
          uniform float uWindowFrac;
          varying vec2 vUv;
          void main() {
            vec3 col = vec3(0.06, 0.11, 0.25);
            if (uHasMap > 0.5) {
              // Smooth continuous top-to-bottom-to-top auto-scroll inside the tall full-page texture
              float maxScroll = max(0.0, 1.0 - uWindowFrac);
              // Smooth ping-pong with gentle pause at top & bottom
              float cycle = 0.5 - 0.5 * cos(uTime * 0.38);
              float topY = 1.0 - cycle * maxScroll;
              float sampleY = topY - (1.0 - vUv.y) * uWindowFrac;
              vec2 uv = vec2(vUv.x, clamp(sampleY, 0.002, 0.998));
              col = texture2D(uMap, uv).rgb;
            }
            float glass = smoothstep(0.0, 0.5, vUv.y) * 0.04;
            col = col * (0.90 + uHover * 0.18) + vec3(0.08, 0.14, 0.28) * glass;

            float edgeX = min(vUv.x, 1.0 - vUv.x);
            float edgeY = min(vUv.y, 1.0 - vUv.y);
            float border = 1.0 - smoothstep(0.014, 0.024, min(edgeX, edgeY));
            vec3 rimCol = mix(vec3(0.914, 0.894, 0.847) * 0.5, vec3(1.0, 0.357, 0.122), uHover);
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

  useFrame((state, delta) => {
    const camZ = state.camera.position.z;

    // Sequential 3D scroll-stage pop-forward choreography
    const distFromFocal = zPos - (camZ - 8.2);
    const scrollPop = Math.exp(-(distFromFocal * distFromFocal) / 14.5);
    const stageFocus = Math.max(scrollPop, isHovered ? 1.0 : 0.0);

    if (meshRef.current) {
      const u = meshRef.current.material.uniforms;
      u.uMap.value = pageTex;
      u.uHasMap.value = pageTex ? 1.0 : 0.0;
      u.uTime.value = state.clock.elapsedTime + index * 1.35;
      // Frame aspect is 3.7 / 2.65 ≈ 1.40 -> viewport height in texture = (1 / 1.40) / aspectRatio
      const visibleFrac = THREE.MathUtils.clamp(0.715 / Math.max(0.72, aspectRatio), 0.24, 1.0);
      u.uWindowFrac.value = visibleFrac;

      u.uHover.value = THREE.MathUtils.lerp(u.uHover.value, stageFocus, Math.min(1, delta * 7));
      u.uBend.value = THREE.MathUtils.lerp(
        u.uBend.value,
        THREE.MathUtils.lerp(1.0, 0.22, stageFocus),
        Math.min(1, delta * 6)
      );
    }

    if (frameRef.current) {
      const wallX = side * (isMobile ? 3.2 : 5.05);
      const stageX = side * (isMobile ? 0.45 : 2.15);
      const wallRotY = side < 0 ? Math.PI / 2 - 0.16 : -Math.PI / 2 + 0.16;
      const stageRotY = side < 0 ? (isMobile ? 0.12 : 0.28) : isMobile ? -0.12 : -0.28;
      const baseScale = isMobile ? 0.72 : 1.0;
      const targetScale = THREE.MathUtils.lerp(baseScale, isMobile ? 0.92 : 1.26, stageFocus);
      const baseY = isMobile ? 0.95 : 0.35;
      const stageY = isMobile ? 1.25 : 0.58;

      frameRef.current.position.x = THREE.MathUtils.lerp(
        frameRef.current.position.x,
        THREE.MathUtils.lerp(wallX, stageX, stageFocus),
        Math.min(1, delta * 5.5)
      );
      frameRef.current.position.y = THREE.MathUtils.lerp(
        frameRef.current.position.y,
        THREE.MathUtils.lerp(baseY, stageY, stageFocus),
        Math.min(1, delta * 5.5)
      );
      frameRef.current.position.z = THREE.MathUtils.lerp(
        frameRef.current.position.z,
        zPos + stageFocus * 1.15,
        Math.min(1, delta * 5.5)
      );
      frameRef.current.rotation.y = THREE.MathUtils.lerp(
        frameRef.current.rotation.y,
        THREE.MathUtils.lerp(wallRotY, stageRotY, stageFocus),
        Math.min(1, delta * 5.5)
      );
      frameRef.current.scale.setScalar(
        THREE.MathUtils.lerp(frameRef.current.scale.x, targetScale, Math.min(1, delta * 5.5))
      );
    }
  });

  const rotY = side < 0 ? Math.PI / 2 - 0.14 : -Math.PI / 2 + 0.14;

  return (
    <group ref={frameRef} position={[side * 5.05, 0.35, zPos]} rotation={[0, rotY, 0]}>
      <mesh ref={meshRef} material={shaderMat}>
        <planeGeometry args={[3.7, 2.65, 12, 1]} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   5. Samer Monochrome Figure in Volumetric Navy Light Cone
   -------------------------------------------------------------------------- */
function SamerFigure3D({ streetStateRef, isRtl, isMobile, hoveredSide, onHeroReady }) {
  const groupRef = useRef(null);
  const coneRef = useRef(null);
  const figureMeshRef = useRef(null);
  const [textures, setTextures] = useState({});
  const [depthTextures, setDepthTextures] = useState({});
  const currentPoseRef = useRef('front');
  const prevPoseRef = useRef('front');
  const mixRef = useRef(1.0);
  const pointerTargetRef = useRef(new THREE.Vector2(0, 0));

  // Priority-load 'front' pose immediately so Hero 3D renders on frame 1 with zero stall,
  // then stagger the remaining 5 poses quietly in the background!
  useEffect(() => {
    let disposed = false;
    const loader = new THREE.TextureLoader();
    const allLoaded = [];
    const timers = [];

    const loadPose = (key, notifyHero = false) => {
      loader.load(POSE_PATHS[key], (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        allLoaded.push(tex);
        setTextures((prev) => ({ ...prev, [key]: tex }));
        if (notifyHero && onHeroReady) onHeroReady();
      });
      loader.load(POSE_DEPTH_PATHS[key], (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.minFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        allLoaded.push(tex);
        setDepthTextures((prev) => ({ ...prev, [key]: tex }));
      });
    };

    // Frame 0: Hero front pose immediately
    loadPose('front', true);

    // Remaining poses staggered 120ms apart
    POSE_KEYS.filter((k) => k !== 'front').forEach((key, idx) => {
      const t = setTimeout(() => {
        if (!disposed) loadPose(key, false);
      }, 220 + idx * 120);
      timers.push(t);
    });

    return () => {
      disposed = true;
      timers.forEach(clearTimeout);
      allLoaded.forEach((t) => t.dispose());
    };
  }, [onHeroReady]);

  const figureMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTexA: { value: null },
          uTexB: { value: null },
          uDepthTex: { value: null },
          uHasDepth: { value: 0.0 },
          uMix: { value: 1.0 },
          uHasTex: { value: 0.0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uRimOrange: { value: 0.22 },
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
          uniform sampler2D uDepthTex;
          uniform float uHasDepth;
          uniform float uMix;
          uniform float uHasTex;
          uniform vec2 uPointer;
          uniform float uRimOrange;
          varying vec2 vUv;

          void main() {
            if (uHasTex < 0.5) discard;

            // True 3D depth-map parallax displacement (no dark navy tint!)
            float depthVal = uHasDepth > 0.5 ? texture2D(uDepthTex, vUv).r : 0.5;
            vec2 parallaxOffset = uPointer * (depthVal - 0.35) * 0.026;
            vec2 uv = clamp(vUv + parallaxOffset, 0.002, 0.998);

            vec4 ca = texture2D(uTexA, uv);
            vec4 cb = texture2D(uTexB, uv);
            vec4 c = mix(ca, cb, uMix);
            if (c.a < 0.04) discard;

            // Natural studio portrait color — lifted cleanly with ZERO navy/blue shadow crushing
            vec3 col = pow(clamp(c.rgb * 1.24, 0.0, 1.0), vec3(0.88));
            // Subtle warm studio key light on face & upper torso for crisp 3D presence
            float faceLift = smoothstep(0.45, 0.92, vUv.y);
            col += vec3(0.055, 0.052, 0.048) * faceLift * (0.35 + depthVal * 0.65);

            // Subtle clean warm rim on outer silhouette edge only
            float edgeRim = smoothstep(0.86, 0.18, c.a);
            col += vec3(1.0, 0.44, 0.22) * edgeRim * uRimOrange * 0.45;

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
    const depthB = depthTextures[currentPoseRef.current] || depthTextures.front || null;

    if (figureMeshRef.current) {
      const u = figureMeshRef.current.material.uniforms;
      u.uTexA.value = texA;
      u.uTexB.value = texB;
      u.uDepthTex.value = depthB;
      u.uHasDepth.value = depthB ? 1.0 : 0.0;
      u.uMix.value = mixRef.current;
      u.uHasTex.value = texB ? 1.0 : 0.0;
      pointerTargetRef.current.set(s.pointerX, s.pointerY);
      u.uPointer.value.lerp(pointerTargetRef.current, Math.min(1, delta * 7));
      const inShuttersOrFinale = (p > 0.14 && p < 0.44) || p > 0.82 ? 0.45 : 0.22;
      u.uRimOrange.value = THREE.MathUtils.lerp(u.uRimOrange.value, inShuttersOrFinale, Math.min(1, delta * 4));
    }
    if (coneRef.current) {
      coneRef.current.material.uniforms.uOrangeMix.value = THREE.MathUtils.lerp(
        coneRef.current.material.uniforms.uOrangeMix.value,
        p > 0.82 ? 1.0 : p > 0.15 && p < 0.44 ? 0.45 : 0.0,
        Math.min(1, delta * 3)
      );
    }

    // Choreograph Samer's interactive 3D presence across every chapter
    // On mobile portrait, lift Samer into the open upper theater stage so bottom cards never cover him!
    const camZ = state.camera.position.z;
    const heroOffsetX = isMobile
      ? 0.0
      : p < 0.15
      ? 1.15 * rtlSign
      : p < 0.42
      ? 1.35 * rtlSign
      : p <= 0.72
      ? hoveredSide !== 0
        ? -hoveredSide * 0.45
        : 0.0
      : p <= 0.85
      ? 1.25 * rtlSign
      : 0.0;
    const targetZ = p > 0.86 ? -84.0 : camZ - (isMobile ? 5.4 : 4.75);
    const targetY =
      p > 0.86
        ? -0.2
        : (isMobile ? 0.82 : -0.15) + Math.sin(state.clock.elapsedTime * 1.1) * 0.04;

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      heroOffsetX,
      Math.min(1, delta * 4.5)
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

    // Interactive 3D yaw + pitch tilt toward cursor or hovered window
    const lookBiasY = hoveredSide !== 0 ? hoveredSide * 0.22 : s.pointerX * 0.16;
    const lookBiasX = -s.pointerY * 0.07;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -lookBiasY,
      Math.min(1, delta * 6)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      lookBiasX,
      Math.min(1, delta * 6)
    );
  });

  return (
    <group ref={groupRef} position={[1.15, -0.15, 3.2]}>
      {/* Subtle studio backlight cone behind figure */}
      <mesh ref={coneRef} position={[0, 1.35, -0.5]} material={coneMat}>
        <coneGeometry args={[2.2, 6.0, 24, 1, true]} />
      </mesh>
      {/* Samer natural-color 3D depth-parallax cutout plane */}
      <mesh ref={figureMeshRef} material={figureMat}>
        <planeGeometry args={[2.45, 4.38]} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   6. Chapter 6 Finale VS Code IDE Screen Behind Samer (unobstructed)
   -------------------------------------------------------------------------- */
function FinaleDoorway({ codeTex }) {
  const screenRef = useRef(null);

  const screenMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: null },
          uTime: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uTime;
          varying vec2 vUv;
          void main() {
            vec2 uv = vUv;
            if (uv.y < 0.88 && uv.y > 0.20) {
              uv.y = fract(uv.y - uTime * 0.042);
            }
            vec3 col = texture2D(uMap, uv).rgb;
            float edge = 1.0 - smoothstep(0.015, 0.032, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
            col = col * 1.12 + vec3(1.0, 0.357, 0.122) * edge * 0.95;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    return () => screenMat.dispose();
  }, [screenMat]);

  useFrame((state) => {
    if (screenRef.current) {
      screenRef.current.material.uniforms.uMap.value = codeTex;
      screenRef.current.material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group position={[0, 0, -91]}>
      <mesh position={[0, 0.6, -0.32]}>
        <planeGeometry args={[6.4, 5.2]} />
        <meshBasicMaterial color="#FF5B1F" />
      </mesh>
      <mesh ref={screenRef} position={[0, 0.6, -0.18]} material={screenMat}>
        <planeGeometry args={[6.05, 4.85]} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------------
   Lightweight 3D Sky Wordmark ("SAMER") — sits behind Samer in Hero on opaque WebGL swapchain
   -------------------------------------------------------------------------- */
function createWordmarkTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 1024, 256);
  ctx.fillStyle = 'rgba(233, 228, 216, 0.16)';
  ctx.font = '900 220px "Big Shoulders Display", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SAMER', 512, 134);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function HeroWordmark3D({ tex, streetStateRef }) {
  const meshRef = useRef(null);
  useFrame(() => {
    if (!meshRef.current) return;
    const p = streetStateRef.current.progress;
    const vis = p < 0.18;
    meshRef.current.visible = vis;
    if (vis) {
      meshRef.current.material.opacity = Math.max(0, 1 - p / 0.15);
    }
  });
  if (!tex) return null;
  return (
    <mesh ref={meshRef} position={[0, 2.35, -3.5]}>
      <planeGeometry args={[14.5, 3.6]} />
      <meshBasicMaterial map={tex} transparent opacity={1} depthWrite={false} />
    </mesh>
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
function StreetWorld({ streetStateRef, isRtl, isMobile, hoveredProjectSlug, onHeroReady }) {
  const [vscodeTextures, setVscodeTextures] = useState({ shutter: null, finale: null, wordmark: null });

  useEffect(() => {
    const shutterTex = createVSCodeTexture('shutter');
    const finaleTex = createVSCodeTexture('finale');
    const wordmarkTex = createWordmarkTexture();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVscodeTextures({ shutter: shutterTex, finale: finaleTex, wordmark: wordmarkTex });
    return () => {
      shutterTex.dispose();
      finaleTex.dispose();
      wordmarkTex.dispose();
    };
  }, []);

  const hoveredIndex = useMemo(
    () => PROJECTS.findIndex((p) => p.slug === hoveredProjectSlug),
    [hoveredProjectSlug]
  );

  const rtlSign = isRtl ? -1 : 1;
  const hoveredSide = hoveredIndex >= 0 ? (hoveredIndex % 2 === 0 ? -1 : 1) * rtlSign : 0;

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const cam = state.camera;
    const s = streetStateRef.current;

    // On mobile touchscreens, read window.scrollY directly every WebGL frame (zero reflow)
    // so the 3D camera stays 100% locked to momentum scrolling instead of waiting for throttled scroll events
    if (isMobile && s.docH > 1) {
      s.progress = THREE.MathUtils.clamp(window.scrollY / s.docH, 0, 1);
    }

    const p = THREE.MathUtils.clamp(s.progress, 0, 1);

    // Camera spline down the street (z: +8 -> -82), then crane up & back at finale (p > 0.85)
    let targetZ = 8 - p * 96;
    let targetY = (isMobile ? 0.9 : 0.72) + Math.sin(p * Math.PI * 10) * 0.06;
    let targetX = isMobile ? 0 : s.pointerX * 0.35 * rtlSign;
    let lookZ = targetZ - 14;
    let lookY = 0.42 + (isMobile ? 0 : s.pointerY * 0.16);

    if (p > 0.85) {
      const fin = THREE.MathUtils.clamp((p - 0.85) / 0.15, 0, 1);
      const ease = fin * fin * (3 - 2 * fin);
      targetZ = THREE.MathUtils.lerp(-73.6, -54.0, ease);
      targetY = THREE.MathUtils.lerp(isMobile ? 0.9 : 0.72, 12.2, ease);
      lookZ = -84.0;
      lookY = THREE.MathUtils.lerp(0.42, -1.2, ease);
    }

    const zSpeed = isMobile ? 12 : 6.5;
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetX, Math.min(1, delta * 6));
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetY, Math.min(1, delta * 6));
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, targetZ, Math.min(1, delta * zSpeed));
    cam.lookAt(0, lookY, lookZ);
  });

  return (
    <>
      <color attach="background" args={['#050A1C']} />
      <fogExp2 attach="fog" args={['#050A1C', 0.019]} />

      <HeroWordmark3D tex={vscodeTextures.wordmark} streetStateRef={streetStateRef} />
      <StreetFloor streetStateRef={streetStateRef} />
      <StreetArchitecture />

      {/* 5 Open VS Code IDE Displays (no blue shutter flaps) */}
      {SHUTTER_Z.map((zPos, i) => (
        <CodeDisplayWindow
          key={zPos}
          index={i}
          zPos={zPos}
          side={(i % 2 === 0 ? -1 : 1) * rtlSign}
          codeTex={vscodeTextures.shutter}
          isMobile={isMobile}
        />
      ))}

      {/* 8 Curved Shop Windows (zero-freeze GPU shader auto-scroll on ALL 8 sites) */}
      {PROJECTS.map((project, i) => (
        <CurvedShopWindow
          key={project.slug}
          project={project}
          index={i}
          zPos={WINDOW_Z[i]}
          side={(i % 2 === 0 ? -1 : 1) * rtlSign}
          isHovered={hoveredProjectSlug === project.slug}
          isMobile={isMobile}
        />
      ))}

      <SamerFigure3D
        streetStateRef={streetStateRef}
        isRtl={isRtl}
        isMobile={isMobile}
        hoveredSide={hoveredSide}
        onHeroReady={onHeroReady}
      />

      <FinaleDoorway codeTex={vscodeTextures.finale} />
      <StreetParticles isMobile={isMobile} />
    </>
  );
}

export default function ShutterStreetCanvas({ streetStateRef, isRtl, hoveredProjectSlug, onHeroReady }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div className="ss-canvas-wrap" aria-hidden="true">
      <Canvas
        dpr={1}
        camera={{ fov: isMobile ? 62 : 46, near: 0.1, far: 160, position: [0, isMobile ? 0.9 : 0.72, 8] }}
        gl={{
          antialias: false,
          powerPreference: 'high-performance',
          alpha: false,
          stencil: false,
        }}
      >
        <StreetWorld
          streetStateRef={streetStateRef}
          isRtl={isRtl}
          isMobile={isMobile}
          hoveredProjectSlug={hoveredProjectSlug}
          onHeroReady={onHeroReady}
        />
      </Canvas>
    </div>
  );
}
