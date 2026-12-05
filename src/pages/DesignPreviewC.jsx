import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowRight, ArrowUpRight, Layers, Play, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import '../design/v2-tokens.css';
import { evaluateWebGLCapability, getRtlSign, MOTION, prefersReducedMotion } from '../design/motion';
import V2Navbar from '../components/v2/V2Navbar';
import V2Footer from '../components/v2/V2Footer';
import SignatureButton from '../components/v2/SignatureButton';
import CustomCursor from '../components/v2/CustomCursor';
import SplitReveal from '../components/v2/SplitReveal';
import ProjectsShowcaseSection from '../components/v2/ProjectsShowcaseSection';
import { ServicesScrollSection, TransitionCommerceSection } from '../components/v2/ScrollStorySections';
import {
  FinalCtaContactSection,
  GeoReviewsSection,
  MetricsSplitVeilSection,
} from '../components/v2/MetricsGeoCtaSections';

gsap.registerPlugin(ScrollTrigger);

// Single fixed R3F canvas (lazy-loaded strictly into shared vendor-three chunk after LCP)
const MasterScrollCanvas = lazy(() => import('../components/v2/MasterScrollCanvas'));

const HERO_COPY = {
  tr: {
    title: 'Design Preview C — Style Tile & Hero 3D (Noindex)',
    availability: 'PROJELERE AÇIK • İSTANBUL & REMOTE',
    headline: ['E-ticaret sitenizi', 'satış getiren', 'bir sisteme dönüştürüyorum.'],
    sub: 'Shopify, İKAS ve modern web mimarileriyle yüksek dönüşümlü, hızlı ve otomatik e-ticaret sistemleri.',
    ctaPrimary: 'Ücretsiz Analiz Al',
    ctaSecondary: 'Style Tile İncele',
    platformsLabel: 'UZMANLAŞILAN ALTYAPI & SİSTEMLER',
    platforms: ['Shopify Partner', 'İKAS Specialist', 'React & Next.js', 'API & Stok Senkronu'],
    placeholderNote: 'Geçici Stüdyo Cutout + Prosedürel Depth Map (hero-main bekliyor)',
  },
  en: {
    title: 'Design Preview C — Style Tile & Hero 3D (Noindex)',
    availability: 'AVAILABLE FOR PROJECTS • ISTANBUL & REMOTE',
    headline: ['I turn e-commerce stores', 'into high-converting', 'revenue systems.'],
    sub: 'Conversion-engineered Shopify, İKAS, and modern React storefronts built for sub-second speed and automated operations.',
    ctaPrimary: 'Get Free Audit',
    ctaSecondary: 'Inspect Style Tile',
    platformsLabel: 'SPECIALIZED PLATFORMS & SYSTEMS',
    platforms: ['Shopify Partner', 'İKAS Specialist', 'React & Next.js', 'API & Stock Sync'],
    placeholderNote: 'Temporary Studio Cutout + Procedural Depth Map (awaiting hero-main)',
  },
  ar: {
    title: 'معاينة التصميم C — نظام التصميم والواجهة ثلاثية الأبعاد',
    availability: 'متاح للمشاريع الجديدة • إسطنبول وعن بُعد',
    headline: ['أحوّل متجرك الإلكتروني', 'إلى نظام مبيعات', 'عالي التحويل والأداء.'],
    sub: 'هندسة متاجر شوبيفاي وإيكاس ومعماريات الويب الحديثة لرفع معدل التحويل والسرعة وأتمتة المخزون.',
    ctaPrimary: 'احصل على تحليل مجاني',
    ctaSecondary: 'استعرض نظام التصميم',
    platformsLabel: 'المنصات والتقنيات المتخصصة',
    platforms: ['Shopify Partner', 'خبير İKAS', 'React و Next.js', 'مزامنة المخزون و API'],
    placeholderNote: 'صورة استوديو مؤقتة + خريطة عمق تجريبية (بانتظار hero-main)',
  },
};

const COLOR_TOKENS = [
  { name: '--v2-bg-obsidian', hex: '#0B0C0E', role: 'Ana Zemin (Basalt)', contrast: 'Base' },
  { name: '--v2-bg-surface', hex: '#121417', role: 'Kart Yüzeyi', contrast: '1.1:1' },
  { name: '--v2-bg-elevated', hex: '#191C21', role: 'Hover / Aktif Yüzey', contrast: '1.3:1' },
  { name: '--v2-ink-primary', hex: '#F4F0E8', role: 'Ana Metin (Alabaster)', contrast: '17.2:1 AAA' },
  { name: '--v2-ink-secondary', hex: '#A6A095', role: 'İkincil Metin (Stone)', contrast: '7.4:1 AAA' },
  { name: '--v2-ink-muted', hex: '#78736A', role: 'Meta / Etiketler', contrast: '4.6:1 AA' },
  { name: '--v2-accent', hex: '#D4843E', role: 'İmza Vurgu (Copper)', contrast: '7.1:1 AA+' },
  { name: '--v2-accent-hover', hex: '#E59852', role: 'Vurgu Hover', contrast: '8.7:1 AAA' },
];

const PROJECT_BRAND_COLORS = [
  { name: 'Default Copper', hex: '#D4843E', sector: 'Samer / Softinity' },
  { name: 'TAAM Club', hex: '#002664', sector: 'Restoran' },
  { name: 'AIO Coffee', hex: '#4A1525', sector: 'Specialty Coffee' },
  { name: 'AIO Toptan', hex: '#5E142B', sector: 'B2B Toptan' },
  { name: 'Nourla Hotel', hex: '#6F7255', sector: 'Butik Otel' },
  { name: 'Softinity', hex: '#1E3A5F', sector: 'Yazılım & AI' },
  { name: 'Minel Aşk (Çıkarıldı)', hex: '#4A1014', sector: 'Moda (Shopify)' },
  { name: 'Shesea (Çıkarıldı)', hex: '#725E4E', sector: 'Moda (İKAS)' },
  { name: 'Güzide Mertcan (Çıkarıldı)', hex: '#45373A', sector: 'Kişisel Marka' },
];

const SPACING_STEPS = [
  { token: 'space-1', px: 4 },
  { token: 'space-2', px: 8 },
  { token: 'space-3', px: 16 },
  { token: 'space-4', px: 24 },
  { token: 'space-5', px: 32 },
  { token: 'space-6', px: 48 },
  { token: 'space-8', px: 64 },
  { token: 'space-10', px: 96 },
  { token: 'space-12', px: 128 },
];

export default function DesignPreviewC() {
  const { i18n } = useTranslation();
  const lang = ['tr', 'en', 'ar'].includes(i18n.language) ? i18n.language : 'tr';
  const isRtl = lang === 'ar';
  const copy = HERO_COPY[lang] || HERO_COPY.tr;

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());
  const [webglReady, setWebglReady] = useState(false);
  const [idleReady, setIdleReady] = useState(false);
  const [capability, setCapability] = useState(() => evaluateWebGLCapability());
  const [cssTilt, setCssTilt] = useState({ rx: 0, ry: 0 });
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [projectsSync, setProjectsSync] = useState({ projects: [], activeIndex: 0, nearViewport: false });
  const [activeBrand, setActiveBrand] = useState(PROJECT_BRAND_COLORS[0]);
  const [motionReplayKey, setMotionReplayKey] = useState(0);

  const heroRef = useRef(null);
  const scrollStateRef = useRef({
    heroOut: 0,
    t1Progress: 0,
    t1Weight: 0,
    servicesProgress: 0,
    servicesWeight: 0,
    metricsProgress: 0,
    metricsWeight: 0,
    projectsWeight: 0,
    ctaWeight: 0,
    activeServiceIndex: 0,
    projectHovered: false,
    velocity: 0,
    pointer: { x: 0, y: 0 },
  });
  const motionDemoRef = useRef(null);

  // Ensure static index.html robots/googlebot tags are also set to noindex, nofollow on preview
  useEffect(() => {
    const staticRobots = document.querySelectorAll('meta[name="robots"]:not([data-rh]), meta[name="googlebot"]:not([data-rh])');
    const prev = Array.from(staticRobots).map((el) => [el, el.getAttribute('content')]);
    staticRobots.forEach((el) => el.setAttribute('content', 'noindex, nofollow'));
    return () => {
      prev.forEach(([el, content]) => {
        if (content !== null) el.setAttribute('content', content);
      });
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      setReducedMotion(mq.matches);
      setCapability(evaluateWebGLCapability());
    };
    const onResize = () => setIsMobile(window.innerWidth < 768);
    mq.addEventListener?.('change', onMotionChange);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      mq.removeEventListener?.('change', onMotionChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Mount WebGL strictly AFTER LCP / first paint via requestIdleCallback
  useEffect(() => {
    if (!capability.enabled) return;
    let cancelled = false;
    let idleId;
    let timerId;

    const enableAfterPaint = () => {
      if (!cancelled) setIdleReady(true);
    };

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(enableAfterPaint, { timeout: 1200 });
    } else {
      timerId = window.setTimeout(enableAfterPaint, 300);
    }

    return () => {
      cancelled = true;
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [capability.enabled]);

  // Motion Playground replay animation
  useEffect(() => {
    if (motionReplayKey === 0 || reducedMotion || !motionDemoRef.current) return;
    const bars = motionDemoRef.current.querySelectorAll('.motion-bar');
    const ctx = gsap.context(() => {
      bars.forEach((bar) => {
        const ease = bar.getAttribute('data-ease') || MOTION.ease.outExpo;
        const duration = parseFloat(bar.getAttribute('data-duration') || '0.56');
        gsap.fromTo(
          bar,
          { scaleX: 0.08 },
          { scaleX: 1, duration, ease, transformOrigin: isRtl ? 'right center' : 'left center' }
        );
      });
    }, motionDemoRef);
    return () => ctx.revert();
  }, [motionReplayKey, reducedMotion, isRtl]);

  // Single RAF loop: Lenis + GSAP ScrollTrigger (scrollerProxy) driving scrollStateRef
  // Strictly isolated to /design-preview-c; bypassed on reduced-motion & touch devices.
  useEffect(() => {
    if (reducedMotion) return;

    const isTouch = window.innerWidth < 1024 || 'ontouchstart' in window;
    let lenis = null;
    let tickerFn = null;

    if (!isTouch) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
      });

      lenis.on('scroll', (e) => {
        scrollStateRef.current.velocity = e?.velocity || 0;
        ScrollTrigger.update();
      });

      ScrollTrigger.scrollerProxy(document.documentElement, {
        scrollTop(value) {
          if (arguments.length && lenis) {
            lenis.scrollTo(value, { immediate: true });
          }
          return lenis ? lenis.scroll : window.scrollY;
        },
        getBoundingClientRect() {
          return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
      });

      tickerFn = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // Scene 0 -> 1: Hero dissolve progress
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollStateRef.current.heroOut = self.progress;
        },
      });

      // Scene 1: Transition 1 Particle Morph weight & progress
      ScrollTrigger.create({
        trigger: '#transition-commerce',
        start: 'top 85%',
        end: 'bottom 15%',
        scrub: true,
        onUpdate: (self) => {
          scrollStateRef.current.t1Progress = self.progress;
          scrollStateRef.current.t1Weight = Math.sin(self.progress * Math.PI);
        },
      });

      // Scene 2: Services 3D Depth Tunnel
      ScrollTrigger.create({
        trigger: '#services',
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
        onUpdate: (self) => {
          scrollStateRef.current.servicesProgress = self.progress;
          scrollStateRef.current.servicesWeight = Math.sin(self.progress * Math.PI);
        },
      });

      // Scene 3: Metrics Reactive Data-Wave
      ScrollTrigger.create({
        trigger: '#metrics',
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: true,
        onUpdate: (self) => {
          scrollStateRef.current.metricsProgress = self.progress;
          scrollStateRef.current.metricsWeight = Math.sin(self.progress * Math.PI);
        },
      });

      // Scene 4: Unified Projects 3D Monitor Gallery
      ScrollTrigger.create({
        trigger: '#projects',
        start: 'top 75%',
        end: 'bottom 25%',
        scrub: true,
        onUpdate: (self) => {
          scrollStateRef.current.projectsWeight = Math.sin(self.progress * Math.PI);
        },
      });

      // Scene 6: Final CTA Volumetric Copper Aura
      ScrollTrigger.create({
        trigger: '#final-cta',
        start: 'top 85%',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollStateRef.current.ctaWeight = Math.min(1, self.progress * 1.4);
        },
      });
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) lenis.destroy();
    };
  }, [reducedMotion]);

  const handleSelectService = useCallback((idx) => {
    setActiveServiceIndex(idx);
    scrollStateRef.current.activeServiceIndex = idx;
  }, []);

  const handleSyncProjectsState = useCallback((next) => {
    setProjectsSync((prev) => {
      if (
        prev.activeIndex === next.activeIndex &&
        prev.nearViewport === next.nearViewport &&
        prev.projects === next.projects
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  const handleHeroPointerMove = useCallback((e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = -((e.clientY / window.innerHeight) * 2 - 1);
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    scrollStateRef.current.pointer.x = clampedX;
    scrollStateRef.current.pointer.y = clampedY;

    // Lightweight CSS 3D tilt when in low-tier static poster fallback (and not reduced motion)
    if (!capability.enabled && !reducedMotion) {
      const rtlSign = getRtlSign(isRtl);
      setCssTilt({
        rx: -clampedY * 4.5,
        ry: clampedX * 5.5 * rtlSign,
      });
    }
  }, [capability.enabled, reducedMotion, isRtl]);

  const handleHeroPointerLeave = useCallback(() => {
    scrollStateRef.current.pointer.x = 0;
    scrollStateRef.current.pointer.y = 0;
    if (cssTilt.rx !== 0 || cssTilt.ry !== 0) {
      setCssTilt({ rx: 0, ry: 0 });
    }
  }, [cssTilt.rx, cssTilt.ry]);

  const handleCanvasReady = useCallback(() => {
    setWebglReady(true);
  }, []);

  const shouldMountWebGL = capability.enabled && idleReady;
  const activeDesktopWebGL = shouldMountWebGL && !isMobile;
  const posterSrc = isMobile
    ? '/samer/poses/hero-placeholder-mobile.webp'
    : '/samer/poses/hero-placeholder.webp';

  return (
    <div
      className="v2-root min-h-screen overflow-x-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
      style={{ '--v2-project-ambient': activeBrand.hex }}
    >
      {/* STRICT NOINDEX ON ALL 3 LANGUAGES */}
      <Helmet>
        <html lang={lang} dir={isRtl ? 'rtl' : 'ltr'} />
        <title>{copy.title}</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
      </Helmet>

      {/* Architectural Hairline Grid + Film Grain */}
      <div className="fixed inset-0 v2-arch-grid pointer-events-none z-0" aria-hidden="true" />
      <div className="fixed inset-0 v2-grain z-0" aria-hidden="true" />

      {/* Precision Architectural Custom Cursor (desktop pointer-fine only) */}
      <CustomCursor />

      {/* SINGLE FIXED R3F CANVAS — STRICTLY 1 WEBGL CONTEXT ACROSS ALL SCENES */}
      {shouldMountWebGL && (
        <Suspense fallback={null}>
          <MasterScrollCanvas
            scrollStateRef={scrollStateRef}
            isMobile={isMobile}
            isRtl={isRtl}
            onHeroReady={handleCanvasReady}
            projects={projectsSync.projects}
            activeProjectIndex={projectsSync.activeIndex}
            projectsNearViewport={projectsSync.nearViewport}
          />
        </Suspense>
      )}

      {/* V2 Architectural Navbar */}
      <V2Navbar lang={lang} />

      {/* ====================================================================
          PART 1: HERO PROTOTYPE (SINGLE 3D DEPTH SCENE + REAL DOM COPY)
          ==================================================================== */}
      <section
        id="hero"
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative z-10 min-h-[92vh] pt-28 pb-16 sm:pt-32 sm:pb-20 flex items-center border-b border-[#F4F0E8]/10 overflow-hidden"
      >
        {/* Subtle Copper Ambient Halo behind portrait */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-700"
          aria-hidden="true"
          style={{
            background: isRtl
              ? 'radial-gradient(620px circle at 24% 48%, rgba(212, 132, 62, 0.14), transparent 70%)'
              : 'radial-gradient(620px circle at 76% 48%, rgba(212, 132, 62, 0.14), transparent 70%)',
          }}
        />

        <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Text Column (100% Real DOM — Never inside Canvas) */}
          <div className="lg:col-span-7 flex flex-col gap-6 z-20">
            {/* Availability + Scene Index */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#121417] border border-[#F4F0E8]/10 text-[#F4F0E8] text-[11px] font-semibold tracking-[0.08em]">
                <span className="relative flex h-2 w-2">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
                </span>
                <span>{copy.availability}</span>
              </div>
              <span className="v2-tabular text-[11px] text-[#78736A]" dir="ltr">
                01 / 07 • PHASE 4A
              </span>
            </div>

            {/* Kinetic Display Headline (Masked SplitReveal line-by-line) */}
            <SplitReveal
              as="h1"
              lines={copy.headline}
              highlightIndex={1}
              immediate
              className="v2-display font-extrabold text-[#F4F0E8] leading-[1.03]"
              style={{ fontSize: 'var(--v2-text-hero)' }}
            />

            {/* Subheadline */}
            <p
              className="text-[#A6A095] leading-relaxed max-w-[54ch]"
              style={{ fontSize: 'var(--v2-text-body-lg)' }}
            >
              {copy.sub}
            </p>

            {/* Signature CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <SignatureButton
                href="#components"
                variant="primary"
                icon={<ArrowRight size={16} className={isRtl ? '-scale-x-100' : ''} />}
              >
                {copy.ctaPrimary}
              </SignatureButton>
              <SignatureButton href="#style-tile" variant="secondary">
                {copy.ctaSecondary}
              </SignatureButton>
            </div>

            {/* Platform Strip */}
            <div className="pt-6 mt-2 border-t border-[#F4F0E8]/10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#78736A] block mb-3">
                {copy.platformsLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {copy.platforms.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-md bg-[#121417] border border-[#F4F0E8]/10 text-xs font-medium text-[#F4F0E8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 3D Depth Portrait Stage (Static LCP Poster + Ref 1 Decorative SAMER Stroke + Fixed Canvas Projection) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative z-10">
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-xl border border-[#F4F0E8]/10 bg-[#121417]/40 overflow-hidden">
              {/* Ref 1 Decorative Solid Display Wordmark BEHIND portrait (strictly aria-hidden) */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-x-0 top-[26%] text-center v2-display font-extrabold text-[5.5rem] leading-none tracking-tight text-[#F4F0E8]/14 z-0"
              >
                SAMER
              </span>

              {/* Architectural corner ticks */}
              <span className="absolute top-3 start-3 w-3 h-3 border-t border-s border-[#D4843E]/60 pointer-events-none z-20" />
              <span className="absolute top-3 end-3 w-3 h-3 border-t border-e border-[#D4843E]/60 pointer-events-none z-20" />
              <span className="absolute bottom-3 start-3 w-3 h-3 border-b border-s border-[#D4843E]/60 pointer-events-none z-20" />
              <span className="absolute bottom-3 end-3 w-3 h-3 border-b border-e border-[#D4843E]/60 pointer-events-none z-20" />

              {/* Instant LCP Static Cutout Poster (Strict LCP element; hands off to fixed MasterScrollCanvas on desktop) */}
              <img
                src={posterSrc}
                alt="Samer Allaham — E-Ticaret ve Yazılım Mühendisi"
                width="1024"
                height="1280"
                fetchPriority="high"
                decoding="async"
                style={
                  !capability.enabled && !reducedMotion
                    ? {
                        transform: `perspective(900px) rotateX(${cssTilt.rx}deg) rotateY(${cssTilt.ry}deg)`,
                        transition: 'transform 220ms cubic-bezier(0.25, 1, 0.5, 1)',
                      }
                    : undefined
                }
                className={`relative z-10 w-full h-full object-contain object-bottom transition-opacity duration-500 ${
                  activeDesktopWebGL && webglReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />

              {/* Ref 1 Decorative 1px Hollow Outline Stroke OVER portrait (strictly aria-hidden) */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-x-0 top-[26%] text-center v2-display font-extrabold text-[5.5rem] leading-none tracking-tight text-transparent z-20"
                style={{ WebkitTextStroke: '1px rgba(244, 240, 232, 0.28)' }}
              >
                SAMER
              </span>

              {/* Subtle bottom telemetry bar */}
              <div className="absolute bottom-3 inset-x-4 z-20 flex items-center justify-between text-[10px] v2-tabular text-[#A6A095] bg-[#0B0C0E]/80 border border-[#F4F0E8]/10 rounded px-2.5 py-1.5" dir="ltr">
                <span>
                  {reducedMotion
                    ? 'MODE: REDUCED-MOTION (STATIC)'
                    : capability.enabled
                    ? webglReady
                      ? 'SINGLE FIXED R3F CANVAS ACTIVE'
                      : 'LCP POSTER → IDLE WEBGL...'
                    : `FALLBACK: CSS TILT (${capability.reason.toUpperCase()})`}
                </span>
                <span className="text-[#D4843E]">DPR ≤ {isMobile ? '1.5' : '2'}</span>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-[#78736A] text-center">
              {copy.placeholderNote}
            </p>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 1: TRANSITION 1 — PORTRAIT DISSOLVE → SHOPIFY & İKAS DATA FLOW
          ==================================================================== */}
      <TransitionCommerceSection lang={lang} hasWebGL={activeDesktopWebGL && webglReady} />

      {/* ====================================================================
          SCENE 2: SERVICES — 5 CORE SERVICES WITH 5 DEDICATED 3D OBJECTS
          ==================================================================== */}
      <ServicesScrollSection
        lang={lang}
        activeServiceIndex={activeServiceIndex}
        onSelectService={handleSelectService}
        hasWebGL={activeDesktopWebGL && webglReady}
      />

      {/* ====================================================================
          SCENE 3: METRICS — REF 2/3 SPLIT-VEIL + REACTIVE PARTICLE WAVE
          ==================================================================== */}
      <MetricsSplitVeilSection lang={lang} />

      {/* ====================================================================
          SCENE 4: UNIFIED 3D PROJECTS SHOWCASE (SINGLE WEBGL CONTEXT)
          ==================================================================== */}
      <ProjectsShowcaseSection
        lang={lang}
        scrollStateRef={scrollStateRef}
        onSyncProjectsState={handleSyncProjectsState}
      />

      {/* ====================================================================
          SCENE 5: VERIFIED REVIEWS & GEO KNOWLEDGE BASE (REAL DOM SEMANTIC HTML)
          ==================================================================== */}
      <GeoReviewsSection lang={lang} />

      {/* ====================================================================
          SCENE 6: FINAL CTA + POINTER-REACTIVE COPPER AURA + EMAILJS/WHATSAPP
          ==================================================================== */}
      <FinalCtaContactSection lang={lang} />

      {/* ====================================================================
          PART 2: STYLE TILE — COLOR, TYPOGRAPHY, SPACING, BUTTONS, CARDS, MOTION
          ==================================================================== */}
      <main id="style-tile" className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 py-20 sm:py-28 flex flex-col gap-24">

        {/* 2.1 COLOR TOKENS & 8-PROJECT AMBIENT BRAND SYSTEM */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#F4F0E8]/10">
            <div>
              <span className="v2-tabular text-xs text-[#D4843E] block mb-2" dir="ltr">01 / COLOR SYSTEM</span>
              <h2 className="v2-display font-bold text-[#F4F0E8]" style={{ fontSize: 'var(--v2-text-h2)' }}>
                {isRtl ? 'لوحة الألوان وتباين WCAG AA' : lang === 'en' ? 'Obsidian & Copper Palette' : 'Obsidiyen & İşlenmiş Bakır Paleti'}
              </h2>
            </div>
            <p className="text-xs text-[#78736A] max-w-sm">
              {isRtl
                ? 'لون توقيع واحد (#D4843E) بدون تدرجات AI أو بطاقات زجاجية.'
                : 'Tekil imza vurgu (#D4843E). Mor-mavi AI gradyanı ve cam kart yığını yok.'}
            </p>
          </div>

          {/* Core Swatches */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {COLOR_TOKENS.map((c) => (
              <div key={c.name} className="v2-card p-4 flex flex-col gap-3">
                <div
                  className="h-16 rounded-md border border-[#F4F0E8]/12"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="flex flex-col gap-0.5">
                  <span className="v2-tabular text-xs font-semibold text-[#F4F0E8]" dir="ltr">{c.hex}</span>
                  <span className="text-xs text-[#A6A095]">{c.role}</span>
                  <span className="v2-tabular text-[10px] text-[#78736A]" dir="ltr">{c.name} • {c.contrast}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive 8-Project Brand Color Ambient Preview */}
          <div
            className="rounded-xl border p-6 sm:p-8 transition-all duration-500"
            style={{
              background: `radial-gradient(640px circle at 15% 0%, ${activeBrand.hex}33, #121417 65%)`,
              borderColor: `${activeBrand.hex}66`,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="v2-tabular text-[11px] uppercase tracking-[0.12em] text-[#A6A095] block mb-1" dir="ltr">
                  LIVE AMBIENT TEST • {activeBrand.hex}
                </span>
                <h3 className="v2-display font-bold text-xl text-[#F4F0E8]">
                  {activeBrand.name} — <span className="text-[#A6A095] font-normal text-base">{activeBrand.sector}</span>
                </h3>
              </div>
              <span className="text-xs text-[#A6A095]">
                {isRtl ? 'نص ثابت بتباين AA فوق هالة لون العلامة التجارية' : 'Metin kontrastı korunur, yalnızca ortam halesi ve kenar ışığı geçer'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROJECT_BRAND_COLORS.map((proj) => {
                const isActive = proj.name === activeBrand.name;
                return (
                  <button
                    key={proj.name}
                    type="button"
                    onClick={() => setActiveBrand(proj)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#F4F0E8] text-[#0B0C0E] border-[#F4F0E8]'
                        : 'bg-[#0B0C0E]/70 text-[#A6A095] border-[#F4F0E8]/12 hover:text-[#F4F0E8]'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/25"
                      style={{ backgroundColor: proj.hex }}
                    />
                    <span>{proj.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2.2 TYPOGRAPHY SCALE + TR/AR GLYPH TEST + PLUS JAKARTA SANS VS INTER */}
        <section>
          <div className="mb-10 pb-6 border-b border-[#F4F0E8]/10">
            <span className="v2-tabular text-xs text-[#D4843E] block mb-2" dir="ltr">02 / TYPOGRAPHY (3 FAMILIES ONLY • ZERO JETBRAINS MONO)</span>
            <h2 className="v2-display font-bold text-[#F4F0E8]" style={{ fontSize: 'var(--v2-text-h2)' }}>
              {isRtl ? 'مقياس الخطوط واختبار الحروف التركية والعربية' : 'Tipografi Ölçeği & Glif Doğrulama'}
            </h2>
          </div>

          {/* Fluid Scale */}
          <div className="v2-card p-6 sm:p-8 flex flex-col divide-y divide-[#F4F0E8]/10 mb-8">
            <div className="py-5">
              <span className="v2-tabular text-[11px] text-[#78736A] block mb-1" dir="ltr">Display Hero • Bricolage Grotesque 800 • clamp(2.5rem, 5.6vw, 5.25rem)</span>
              <p className="v2-display font-extrabold text-[#F4F0E8] leading-[1.04]" style={{ fontSize: 'var(--v2-text-hero)' }}>
                {isRtl ? 'هندسة التجارة الإلكترونية' : 'Satış Getiren Sistemler.'}
              </p>
            </div>
            <div className="py-5">
              <span className="v2-tabular text-[11px] text-[#78736A] block mb-1" dir="ltr">H2 Section • Bricolage Grotesque 700 • clamp(1.625rem, 3vw, 2.75rem)</span>
              <p className="v2-display font-bold text-[#F4F0E8] leading-[1.12]" style={{ fontSize: 'var(--v2-text-h2)' }}>
                {isRtl ? 'شوبيفاي وإيكاس بسرعة أقل من ثانية' : 'Shopify & İKAS ile Yüksek Dönüşüm'}
              </p>
            </div>
            <div className="py-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <span className="v2-tabular text-[11px] text-[#D4843E] block mb-2" dir="ltr">TURKISH GLYPH TEST (latin-ext • font-display: swap)</span>
                <p className="v2-display font-bold text-xl text-[#F4F0E8] mb-2" dir="ltr">
                  Ğğ Şş İı Çç Öö Üü — İstanbul & Fatih
                </p>
                <p className="text-sm text-[#A6A095] leading-relaxed" dir="ltr">
                  Ğğ Şş İı Çç Öö Üü — Dönüşüm oranı optimizasyonu, hız iyileştirmesi ve ölçeklenebilir mağaza mimarisi. <span className="v2-num font-semibold text-[#F4F0E8]">0123456789 +%35</span>
                </p>
              </div>
              <div dir="rtl" style={{ fontFamily: 'var(--v2-font-ar)', letterSpacing: 0 }}>
                <span className="v2-tabular text-[11px] text-[#D4843E] block mb-2" dir="ltr">ARABIC GLYPH TEST (IBM Plex Sans Arabic • RTL)</span>
                <p className="font-bold text-xl text-[#F4F0E8] mb-2">
                  سامر اللحام — تصميم متاجر شوبيفاي وإيكاس
                </p>
                <p className="text-sm text-[#A6A095] leading-relaxed">
                  حلول متكاملة لزيادة معدل التحويل وسرعة المتاجر الإلكترونية وربط المخزون الآلي في إسطنبول. <span className="v2-num font-semibold text-[#F4F0E8]">0123456789 +%35</span>
                </p>
              </div>
            </div>
          </div>

          {/* Side-by-Side Body Comparison: Plus Jakarta Sans vs Existing Inter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="v2-card p-6 border-[#D4843E]/40">
              <div className="flex items-center justify-between mb-3">
                <span className="v2-tabular text-xs font-semibold text-[#D4843E]" dir="ltr">ÖNERİLEN GÖVDE: Plus Jakarta Sans</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#D4843E]/15 text-[#D4843E] font-semibold">V2 Aktif</span>
              </div>
              <p className="text-base text-[#F4F0E8] leading-relaxed mb-3" style={{ fontFamily: 'var(--v2-font-body)' }}>
                Ajanslar görselliğe, sıradan geliştiriciler yalnızca koda bakar. İkisini birleştirerek dönüşüm oranını artıran, stok senkronizasyonu sağlayan uçtan uca satış sistemleri kuruyorum.
              </p>
              <p className="text-xs text-[#78736A] v2-num" style={{ fontFamily: 'var(--v2-font-body)' }}>
                Ğğ Şş İı Çç Öö Üü • 50+ Mağaza • 4.9 / 5.0 • &lt; 1.1s LCP
              </p>
            </div>
            <div className="v2-card p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="v2-tabular text-xs font-semibold text-[#A6A095]" dir="ltr">MEVCUT GÖVDE: Inter (Self-Hosted)</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#1F2329] text-[#A6A095] font-semibold">Kıyaslama</span>
              </div>
              <p className="text-base text-[#F4F0E8] leading-relaxed mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
                Ajanslar görselliğe, sıradan geliştiriciler yalnızca koda bakar. İkisini birleştirerek dönüşüm oranını artıran, stok senkronizasyonu sağlayan uçtan uca satış sistemleri kuruyorum.
              </p>
              <p className="text-xs text-[#78736A] v2-num" style={{ fontFamily: "'Inter', sans-serif" }}>
                Ğğ Şş İı Çç Öö Üü • 50+ Mağaza • 4.9 / 5.0 • &lt; 1.1s LCP
              </p>
            </div>
          </div>
        </section>

        {/* 2.3 8PX SPACING SCALE */}
        <section>
          <div className="mb-8 pb-5 border-b border-[#F4F0E8]/10">
            <span className="v2-tabular text-xs text-[#D4843E] block mb-2" dir="ltr">03 / SPACING SCALE (8PX BASE)</span>
            <h2 className="v2-display font-bold text-[#F4F0E8]" style={{ fontSize: 'var(--v2-text-h2)' }}>
              {isRtl ? 'مقياس المسافات (أساس 8 بكسل)' : 'Boşluk Ölçeği'}
            </h2>
          </div>
          <div className="v2-card p-6 flex flex-col gap-3">
            {SPACING_STEPS.map((s) => (
              <div key={s.token} className="flex items-center gap-4">
                <span className="v2-tabular text-xs text-[#A6A095] w-24 shrink-0" dir="ltr">{s.token}</span>
                <div className="h-3 rounded-[3px] bg-[#D4843E]/80" style={{ width: `${s.px}px` }} />
                <span className="v2-tabular text-xs text-[#78736A]" dir="ltr">{s.px}px</span>
              </div>
            ))}
          </div>
        </section>

        {/* 2.4 BUTTON STATES MATRIX & CARD PRIMITIVES */}
        <section id="components">
          <div className="mb-10 pb-6 border-b border-[#F4F0E8]/10">
            <span className="v2-tabular text-xs text-[#D4843E] block mb-2" dir="ltr">04 / BUTTONS & CARDS (DESIGN.MD V0 — PRE-PINTEREST)</span>
            <h2 className="v2-display font-bold text-[#F4F0E8]" style={{ fontSize: 'var(--v2-text-h2)' }}>
              {isRtl ? 'حالات الأزرار والبطاقات المعمارية' : 'Buton Durumları & Kart Primitifleri'}
            </h2>
          </div>

          {/* Button States */}
          <div className="v2-card p-6 sm:p-8 mb-8 overflow-x-auto">
            <div className="grid grid-cols-1 gap-8 min-w-[640px]">
              {/* Primary Row */}
              <div>
                <span className="v2-tabular text-xs text-[#A6A095] block mb-4" dir="ltr">
                  PRIMARY SIGNATURE CTA (Magnetic max 6px + Liquid Copper Fill + active:scale 0.97)
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex flex-col gap-1.5 items-start">
                    <SignatureButton variant="primary" icon={<ArrowRight size={15} className={isRtl ? '-scale-x-100' : ''} />}>
                      {copy.ctaPrimary}
                    </SignatureButton>
                    <span className="v2-tabular text-[10px] text-[#78736A]">Default (Interactive)</span>
                  </div>
                  <div className="flex flex-col gap-1.5 items-start">
                    <SignatureButton variant="primary" demoState="hover" icon={<ArrowRight size={15} className={isRtl ? '-scale-x-100' : ''} />}>
                      {copy.ctaPrimary}
                    </SignatureButton>
                    <span className="v2-tabular text-[10px] text-[#78736A]">Hover</span>
                  </div>
                  <div className="flex flex-col gap-1.5 items-start">
                    <SignatureButton variant="primary" demoState="press" icon={<ArrowRight size={15} className={isRtl ? '-scale-x-100' : ''} />}>
                      {copy.ctaPrimary}
                    </SignatureButton>
                    <span className="v2-tabular text-[10px] text-[#78736A]">Press (0.97)</span>
                  </div>
                  <div className="flex flex-col gap-1.5 items-start">
                    <SignatureButton variant="primary" demoState="focus" icon={<ArrowRight size={15} className={isRtl ? '-scale-x-100' : ''} />}>
                      {copy.ctaPrimary}
                    </SignatureButton>
                    <span className="v2-tabular text-[10px] text-[#78736A]">Focus-Visible</span>
                  </div>
                  <div className="flex flex-col gap-1.5 items-start">
                    <SignatureButton variant="primary" disabled icon={<ArrowRight size={15} className={isRtl ? '-scale-x-100' : ''} />}>
                      {copy.ctaPrimary}
                    </SignatureButton>
                    <span className="v2-tabular text-[10px] text-[#78736A]">Disabled</span>
                  </div>
                </div>
              </div>

              {/* Secondary Row */}
              <div className="pt-6 border-t border-[#F4F0E8]/10">
                <span className="v2-tabular text-xs text-[#A6A095] block mb-4" dir="ltr">
                  SECONDARY ARCHITECTURAL BUTTON (1px Hairline Border)
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <SignatureButton variant="secondary">{copy.ctaSecondary}</SignatureButton>
                  <SignatureButton variant="secondary" demoState="hover">{copy.ctaSecondary}</SignatureButton>
                  <SignatureButton variant="secondary" demoState="press">{copy.ctaSecondary}</SignatureButton>
                  <SignatureButton variant="secondary" demoState="focus">{copy.ctaSecondary}</SignatureButton>
                  <SignatureButton variant="secondary" disabled>{copy.ctaSecondary}</SignatureButton>
                </div>
              </div>
            </div>
          </div>

          {/* Card Primitives */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Architectural Service Card */}
            <article className="v2-card p-6 flex flex-col justify-between gap-6 group">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="w-10 h-10 rounded-md bg-[#191C21] border border-[#F4F0E8]/10 flex items-center justify-center text-[#D4843E]">
                    <Layers size={18} />
                  </span>
                  <span className="v2-tabular text-xs text-[#78736A]" dir="ltr">01 / SERVICE</span>
                </div>
                <h3 className="v2-display font-bold text-xl text-[#F4F0E8] mb-2">
                  {isRtl ? 'إنشاء متجر شوبيفاي وإيكاس' : 'Shopify & İKAS Kurulumu'}
                </h3>
                <p className="text-sm text-[#A6A095] leading-relaxed">
                  {isRtl
                    ? 'تصميم مخصص، بوابات الدفع والشحن، وتجربة شراء سريعة خلال 3–7 أيام.'
                    : 'Özel tema, ödeme ve kargo entegrasyonu ile 3–7 günde anahtar teslim mağaza.'}
                </p>
              </div>
              <div className="pt-4 border-t border-[#F4F0E8]/10 flex items-center justify-between text-xs font-semibold text-[#D4843E]">
                <span>{isRtl ? 'استكشف الخدمة' : 'Detayları İncele'}</span>
                <ArrowUpRight size={15} className={isRtl ? '-scale-x-100' : ''} />
              </div>
            </article>

            {/* Tabular Metric Card */}
            <article className="v2-card p-6 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <span className="v2-tabular text-xs text-[#78736A]" dir="ltr">METRIC PRIMITIVE</span>
                <Zap size={16} className="text-[#D4843E]" />
              </div>
              <div>
                <span className="v2-display v2-num font-extrabold text-5xl text-[#F4F0E8] block tracking-tight" dir="ltr">
                  &lt; 1.1s
                </span>
                <span className="text-sm font-semibold text-[#D4843E] mt-2 block">
                  {isRtl ? 'سرعة فتح الهاتف (LCP)' : 'Mobil LCP Açılış Hızı'}
                </span>
                <p className="text-xs text-[#A6A095] mt-1.5 leading-relaxed">
                  {isRtl
                    ? 'أداء في النطاق الأخضر لمؤشرات Core Web Vitals.'
                    : 'Google Core Web Vitals yeşil bölge performansı ve 90+ mobil hız skoru.'}
                </p>
              </div>
            </article>

            {/* Proof / Trust Card */}
            <article className="v2-card p-6 flex flex-col justify-between gap-6 border-[#D4843E]/30">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4843E]">
                  <ShieldCheck size={14} />
                  <span>{isRtl ? 'مؤشرات موثقة' : 'Mevcut Kanıtlar'}</span>
                </span>
                <Sparkles size={15} className="text-[#78736A]" />
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between border-b border-[#F4F0E8]/8 pb-2.5">
                  <span className="text-xs text-[#A6A095]">{isRtl ? 'المشاريع المنجزة' : 'Teslim Edilen Proje'}</span>
                  <span className="v2-display v2-num font-bold text-xl text-[#F4F0E8]" dir="ltr">50+</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#F4F0E8]/8 pb-2.5">
                  <span className="text-xs text-[#A6A095]">{isRtl ? 'رضا العملاء' : 'Müşteri Memnuniyeti'}</span>
                  <span className="v2-display v2-num font-bold text-xl text-[#F4F0E8]" dir="ltr">%98</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-[#A6A095]">{isRtl ? 'تقييم العملاء' : 'Müşteri Puanı'}</span>
                  <span className="v2-display v2-num font-bold text-xl text-[#D4843E]" dir="ltr">4.9 / 5.0</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 2.5 MOTION TOKENS PLAYGROUND */}
        <section id="motion">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pb-5 border-b border-[#F4F0E8]/10">
            <div>
              <span className="v2-tabular text-xs text-[#D4843E] block mb-2" dir="ltr">05 / MOTION TOKENS (src/design/motion.js)</span>
              <h2 className="v2-display font-bold text-[#F4F0E8]" style={{ fontSize: 'var(--v2-text-h2)' }}>
                {isRtl ? 'منحنيات الحركة والزمن' : 'Hareket & Easing Tokenları'}
              </h2>
            </div>
            <SignatureButton
              variant="secondary"
              onClick={() => setMotionReplayKey((k) => k + 1)}
              className="!py-2 !px-4 !text-xs"
              icon={<Play size={13} />}
            >
              {isRtl ? 'إعادة التشغيل' : 'Eğrileri Oynat'}
            </SignatureButton>
          </div>

          <div ref={motionDemoRef} className="v2-card p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { label: 'outExpo • Reveal (560ms)', ease: MOTION.ease.outExpo, css: MOTION.ease.css.outExpo, dur: MOTION.duration.reveal },
              { label: 'outQuart • Micro UI (280ms)', ease: MOTION.ease.outQuart, css: MOTION.ease.css.outQuart, dur: MOTION.duration.ui },
              { label: 'inOutCubic • 3D Scene (900ms)', ease: MOTION.ease.inOutCubic, css: MOTION.ease.css.inOutCubic, dur: MOTION.duration.scene },
              { label: 'springSnappy • Tactile (420ms)', ease: MOTION.ease.springSnappy, css: MOTION.ease.css.springSnappy, dur: 0.42 },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[#F4F0E8]" dir="ltr">{item.label}</span>
                  <span className="v2-tabular text-[10px] text-[#78736A]" dir="ltr">{item.css}</span>
                </div>
                <div className="h-2.5 w-full rounded bg-[#0B0C0E] border border-[#F4F0E8]/10 overflow-hidden">
                  <div
                    className="motion-bar h-full w-full bg-[#D4843E] rounded"
                    data-ease={item.ease}
                    data-duration={item.dur}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* V2 Editorial Mega-Footer */}
      <V2Footer lang={lang} />
    </div>
  );
}
