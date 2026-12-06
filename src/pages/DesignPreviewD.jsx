import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowDown, MessageSquare, ExternalLink, Maximize2 } from 'lucide-react';

import '@fontsource/big-shoulders-display/latin-700';
import '@fontsource/big-shoulders-display/latin-ext-700';
import '@fontsource/big-shoulders-display/latin-800';
import '@fontsource/big-shoulders-display/latin-ext-800';
import '@fontsource/big-shoulders-display/latin-900';
import '@fontsource/big-shoulders-display/latin-ext-900';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '../design/shutter-street.css';
import { SHUTTER_COPY } from '../data/shutterCopy';
import { PROJECTS } from '../data/projects';
import { evaluateWebGLCapability, prefersReducedMotion } from '../design/motion';
import { shutterAudio } from '../design/shutterAudio';

import ShutterNavbar from '../components/shutter/ShutterNavbar';
import ShutterCta from '../components/shutter/ShutterCta';
import ShutterFooter from '../components/shutter/ShutterFooter';
import ProjectUnrollDialog from '../components/shutter/ProjectUnrollDialog';

gsap.registerPlugin(ScrollTrigger);

const ShutterStreetCanvas = lazy(() => import('../components/shutter/ShutterStreetCanvas'));

export default function DesignPreviewD() {
  const { i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const lang = location.pathname.startsWith('/en')
    ? 'en'
    : location.pathname.startsWith('/ar')
    ? 'ar'
    : 'tr';
  const isRtl = lang === 'ar';
  const copy = SHUTTER_COPY[lang] || SHUTTER_COPY.tr;

  const [webglReady, setWebglReady] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [dialogIndex, setDialogIndex] = useState(null);
  const [activeShutterIdx, setActiveShutterIdx] = useState(0);
  const [heroWordmarkVisible, setHeroWordmarkVisible] = useState(true);
  const [projectCopyMap, setProjectCopyMap] = useState(null);

  const lenisRef = useRef(null);
  const streetStateRef = useRef({
    progress: 0,
    velocity: 0,
    pointerX: 0,
    pointerY: 0,
  });

  // Sync i18n language + HTML dir/lang
  useEffect(() => {
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
  }, [lang, isRtl, i18n]);

  // Enforce noindex, nofollow on BOTH Helmet and static index.html meta tags
  useEffect(() => {
    const robotsEl = document.querySelector('meta[name="robots"]:not([data-rh])');
    const googlebotEl = document.querySelector('meta[name="googlebot"]:not([data-rh])');
    const prevRobots = robotsEl?.getAttribute('content');
    const prevGooglebot = googlebotEl?.getAttribute('content');
    if (robotsEl) robotsEl.setAttribute('content', 'noindex, nofollow');
    if (googlebotEl) googlebotEl.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (robotsEl && prevRobots) robotsEl.setAttribute('content', prevRobots);
      if (googlebotEl && prevGooglebot) googlebotEl.setAttribute('content', prevGooglebot);
    };
  }, []);

  // Lazy-load project copy module (keeps main locales.js untouched)
  useEffect(() => {
    let alive = true;
    import('../data/projectsCopy').then((mod) => {
      if (!alive) return;
      const byLang = mod.PROJECTS_COPY?.[lang]?.items || mod.PROJECTS_COPY?.tr?.items || {};
      setProjectCopyMap(byLang);
    });
    return () => {
      alive = false;
    };
  }, [lang]);

  // Post-LCP WebGL capability gate + idle mount
  useEffect(() => {
    const cap = evaluateWebGLCapability();
    if (!cap.enabled) return;

    let cancelled = false;
    const mount = () => {
      if (!cancelled) setWebglReady(true);
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(mount, { timeout: 650 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const timer = setTimeout(mount, 320);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  // Single unified RAF loop: Lenis + GSAP ScrollTrigger + scroll state ref
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const updateScrollState = () => {
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / docH));
      streetStateRef.current.progress = p;
      setHeroWordmarkVisible(p < 0.14);

      // Sync active shutter index directly to #ss-services DOM position
      const svcEl = document.getElementById('ss-services');
      if (svcEl) {
        const rect = svcEl.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.top < vh * 0.78 && rect.bottom > 0) {
          const localP = Math.max(0, Math.min(1, (vh * 0.65 - rect.top) / Math.max(1, rect.height * 0.78)));
          setActiveShutterIdx(Math.min(4, Math.floor(localP * 5)));
        }
      }
    };

    if (reduced) {
      window.addEventListener('scroll', updateScrollState, { passive: true });
      updateScrollState();
      return () => window.removeEventListener('scroll', updateScrollState);
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      updateScrollState();
      const vel = e?.velocity || 0;
      streetStateRef.current.velocity = vel;
      shutterAudio.setScrollVelocity(vel);
    });

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    updateScrollState();

    // Pointer tracking for subtle depth parallax + Samer gaze
    const onPointerMove = (e) => {
      streetStateRef.current.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      streetStateRef.current.pointerY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      shutterAudio.dispose();
    };
  }, []);

  const handleJumpTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, []);

  const handleLanguageSwitch = useCallback(
    (targetLang) => {
      const dest =
        targetLang === 'tr' ? '/design-preview-d' : `/${targetLang}/design-preview-d`;
      navigate(dest);
    },
    [navigate]
  );

  const waHref =
    'https://wa.me/905394611684?text=' +
    encodeURIComponent(
      lang === 'ar'
        ? 'مرحباً سامر، أود الاستفسار عن تطوير متجري الإلكتروني.'
        : lang === 'en'
        ? 'Hi Samer, I would like to discuss my e-commerce project.'
        : 'Merhaba Samer, e-ticaret projem için görüşmek istiyorum.'
    );

  return (
    <div className="shutter-root" dir={isRtl ? 'rtl' : 'ltr'} lang={lang}>
      <Helmet>
        <html lang={lang} dir={isRtl ? 'rtl' : 'ltr'} />
        <title>{copy.metaTitle}</title>
        <meta name="description" content={copy.metaDesc} />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
      </Helmet>

      {/* Skip link for keyboard navigation */}
      <a href="#ss-main-content" className="ss-skip-link">
        {copy.skipToContent}
      </a>

      {/* Giant decorative SAMER backdrop at z-0 — physically occluded BEHIND the z-2 3D Samer figure; fades out past Hero */}
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none fixed inset-x-0 top-[7vh] flex justify-center overflow-hidden z-0 transition-opacity duration-500 ${
          heroWordmarkVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="ss-mega text-[clamp(7.5rem,27vw,25rem)] text-[#E9E4D8]/[0.14] whitespace-nowrap">
          SAMER
        </span>
      </div>

      {/* Fixed Single-Context WebGL 3D Street (lazy, post-LCP, pointer-events: none) */}
      {webglReady && (
        <Suspense fallback={null}>
          <ShutterStreetCanvas
            streetStateRef={streetStateRef}
            isRtl={isRtl}
            hoveredProjectSlug={hoveredSlug}
          />
        </Suspense>
      )}

      {/* Subtle architectural film grain */}
      <div className="ss-grain" aria-hidden="true" />

      {/* Reusable Brutalist Navbar */}
      <ShutterNavbar
        lang={lang}
        copy={copy}
        onJumpTo={handleJumpTo}
        onLanguageSwitch={handleLanguageSwitch}
        soundEnabled={soundEnabled}
        onToggleSound={setSoundEnabled}
      />

      {/* ====================================================================
          MAIN SCROLL CORRIDOR (Real DOM, SEO-complete, keyboard accessible)
          ==================================================================== */}
      <div id="ss-main-content" className="relative z-10">
        {/* ------------------------------------------------------------------
            CHAPTER 0 & 1: ENTRY + WHO / HERO (Zero gate, instant LCP)
            ------------------------------------------------------------------ */}
        <section
          id="ss-entry"
          className="relative min-h-[100svh] flex flex-col justify-between pt-24 pb-10 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto"
        >
          {/* Static LCP Poster (visible immediately; softly yields once 3D figure is mounted on desktop) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none select-none absolute bottom-0 ${
              isRtl ? 'left-4 sm:left-10 lg:left-16' : 'right-4 sm:right-10 lg:right-16'
            } w-[240px] sm:w-[320px] lg:w-[400px] z-[1] transition-opacity duration-700 ${
              webglReady ? 'opacity-0' : 'opacity-95'
            }`}
          >
            <img
              src="/samer/poses/pose-front.webp"
              alt=""
              width="659"
              height="1180"
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto object-contain drop-shadow-[0_0_55px_rgba(255,91,31,0.22)]"
            />
          </div>

          {/* Top structural metadata bar */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#E9E4D8]/22 pb-3 ss-mono text-[11px] text-[#A6B2D0]">
            <span className="inline-flex items-center gap-2 text-[#E9E4D8]">
              <span className="w-2 h-2 bg-[#FF5B1F]" />
              <span>{copy.chapters.entryTag}</span>
            </span>
            <span className="hidden sm:inline" dir="ltr">
              41.0186° N · 28.9404° E
            </span>
            <span className="text-[#FF5B1F]">CH.00 — 06</span>
          </div>

          {/* Center Hero Content — asymmetric left block leaving center/right open for Samer figure */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto py-10">
            <div className="lg:col-span-7 flex flex-col gap-6 text-start">
              {/* Depth-sandwich outline echo */}
              <div
                aria-hidden="true"
                className="ss-mega ss-stroke-text text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.82] -mb-3 select-none"
              >
                SHUTTER STREET
              </div>

              <h1
                className={`ss-display text-[#E9E4D8] max-w-3xl ${
                  isRtl
                    ? 'text-[clamp(2.35rem,5.1vw,4.75rem)] leading-[1.2]'
                    : 'text-[clamp(2.9rem,6.6vw,6.1rem)] leading-[0.92]'
                }`}
              >
                {copy.chapters.h1}
              </h1>

              <p className="text-base sm:text-lg text-[#E9E4D8]/85 max-w-xl leading-relaxed bg-[#050A1C]/65 border-s-2 border-[#FF5B1F] ps-4 py-1">
                {copy.chapters.lead}
              </p>

              {/* Two clear CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleJumpTo('ss-finale')}
                  className="ss-btn-primary px-6 sm:px-8 py-4 text-xs sm:text-sm uppercase"
                >
                  <span>{copy.chapters.ctaPrimary}</span>
                  <ArrowUpRight size={16} />
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ss-btn-ghost px-6 py-4 text-xs sm:text-sm uppercase"
                >
                  <MessageSquare size={15} />
                  <span>{copy.chapters.ctaWhatsapp}</span>
                </a>
              </div>
            </div>

            {/* Right lower corner: Spinning Circular Badge */}
            <div className="lg:col-span-5 flex lg:justify-end items-end">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center bg-[#050A1C]/70 border border-[#E9E4D8]/25 rounded-full">
                <svg
                  viewBox="0 0 120 120"
                  className="w-full h-full ss-spin-badge p-1"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="ss-badge-circle"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    fill="#E9E4D8"
                    fontSize="8.6"
                    fontWeight="700"
                    letterSpacing="2.2"
                    direction="ltr"
                  >
                    <textPath href="#ss-badge-circle">
                      {isRtl
                        ? 'WEB · E-COMMERCE · AUTOMATION · ISTANBUL · '
                        : copy.chapters.badgeText}
                    </textPath>
                  </text>
                </svg>
                <ArrowDown size={20} className="absolute text-[#FF5B1F]" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Bottom scroll cue */}
          <div className="relative z-10 flex items-center justify-between border-t border-[#E9E4D8]/22 pt-3 ss-mono text-[11px] text-[#A6B2D0]">
            <span>{copy.chapters.scrollHint}</span>
            <span className="text-[#E9E4D8]">SHOPIFY · İKAS · REACT · API</span>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 2: 01–05 SERVICES (ROLLER SHUTTERS / KEPENKLER)
            ------------------------------------------------------------------ */}
        <section
          id="ss-services"
          className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto border-t-2 border-[#E9E4D8]/25"
        >
          {/* Giant scaling numeral behind chapter */}
          <div
            aria-hidden="true"
            className={`pointer-events-none select-none sticky top-24 h-0 overflow-visible flex ${
              isRtl ? 'justify-start' : 'justify-end'
            } z-0`}
          >
            <span className="ss-mega text-[clamp(9rem,24vw,22rem)] text-[#FF5B1F]/[0.13] leading-none">
              {String(activeShutterIdx + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="relative z-10 flex items-start gap-6 lg:gap-10">
            {/* Vertical rotated chapter label */}
            <div className="hidden md:flex flex-col items-center gap-4 pt-2 shrink-0">
              <span className="ss-mono text-xs text-[#FF5B1F]">02</span>
              <div className="w-px h-14 bg-[#E9E4D8]/30" />
              <span className="ss-vertical-label">{copy.chapters.servicesVertical}</span>
            </div>

            <div className="flex-1 flex flex-col gap-10">
              <div className="text-start max-w-2xl">
                <div className="ss-mono text-xs text-[#FF5B1F] uppercase mb-2">
                  02 // {copy.chapters.servicesVertical}
                </div>
                <h2 className="ss-display text-[clamp(2.8rem,7vw,6.2rem)] text-[#E9E4D8]">
                  {copy.chapters.servicesTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#A6B2D0] mt-3 max-w-xl">
                  {copy.chapters.servicesSub}
                </p>
              </div>

              {/* 5 Roller Shutter Storefronts */}
              <div className="flex flex-col border-t-2 border-[#E9E4D8]/30">
                {copy.services.map((svc, idx) => {
                  const isActive = idx <= activeShutterIdx;
                  return (
                    <div
                      key={svc.num}
                      onMouseEnter={() => {
                        setActiveShutterIdx(idx);
                        shutterAudio.playShutterClatter();
                      }}
                      className={`group relative border-b border-[#E9E4D8]/22 transition-colors duration-200 ${
                        isActive
                          ? 'bg-[#0A1330]/82 border-s-4 border-s-[#FF5B1F]'
                          : 'bg-[#050A1C]/75 hover:bg-[#0A1330]/85'
                      }`}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-5 sm:p-7 text-start">
                        <div className="md:col-span-2 flex items-center gap-3">
                          <span className="ss-display text-4xl sm:text-5xl text-[#FF5B1F]">
                            {svc.num}
                          </span>
                          <span className="ss-mono text-[10px] px-2 py-0.5 border border-[#FF5B1F]/50 text-[#E9E4D8] uppercase">
                            {isActive ? copy.chapters.shutterOpen : copy.chapters.shutterClosed}
                          </span>
                        </div>

                        <div className="md:col-span-4">
                          <h3 className="ss-display text-3xl sm:text-4xl text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors">
                            {svc.title}
                          </h3>
                          <span className="ss-mono text-[10px] text-[#A6B2D0] uppercase">
                            {svc.tag}
                          </span>
                        </div>

                        <p className="md:col-span-4 text-sm text-[#E9E4D8]/80 leading-relaxed">
                          {svc.desc}
                        </p>

                        <div className="md:col-span-2 flex md:justify-end">
                          <Link
                            to={svc.route}
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#E9E4D8]/32 ss-mono text-xs text-[#E9E4D8] group-hover:bg-[#FF5B1F] group-hover:border-[#FF5B1F] group-hover:text-[#050A1C] font-bold transition-colors"
                          >
                            <span>{svc.num}</span>
                            <ArrowUpRight size={15} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 3: SELECTED WORK (8 CURVED SHOP WINDOWS)
            Asymmetric left/right columns leave central street corridor visible!
            ------------------------------------------------------------------ */}
        <section
          id="ss-work"
          className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto border-t-2 border-[#E9E4D8]/25"
        >
          <div className="flex items-start gap-6 lg:gap-10">
            <div className="hidden md:flex flex-col items-center gap-4 pt-2 shrink-0">
              <span className="ss-mono text-xs text-[#FF5B1F]">03</span>
              <div className="w-px h-14 bg-[#E9E4D8]/30" />
              <span className="ss-vertical-label">{copy.chapters.workVertical}</span>
            </div>

            <div className="flex-1 flex flex-col gap-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-start">
                <div>
                  <div className="ss-mono text-xs text-[#FF5B1F] uppercase mb-2">
                    03 // {copy.chapters.workVertical} — 01–08
                  </div>
                  <h2 className="ss-display text-[clamp(2.8rem,7.2vw,6.4rem)] text-[#E9E4D8]">
                    {copy.chapters.workTitle}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#A6B2D0] max-w-md">
                  {copy.chapters.workSub}
                </p>
              </div>

              {/* 8 Storefront Windows — 2 staggered columns with wide center street gap on desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-x-36 lg:gap-y-12">
                {PROJECTS.map((project, idx) => {
                  const pCopy = projectCopyMap?.[project.slug];
                  const isHovered = hoveredSlug === project.slug;
                  return (
                    <article
                      key={project.slug}
                      onMouseEnter={() => setHoveredSlug(project.slug)}
                      onMouseLeave={() => setHoveredSlug(null)}
                      className={`group flex flex-col bg-[#0A1330]/88 border-2 transition-all duration-200 ${
                        idx % 2 === 1 ? 'md:mt-14' : ''
                      } ${
                        isHovered
                          ? 'border-[#FF5B1F] shadow-[0_0_40px_rgba(255,91,31,0.22)] -translate-y-1'
                          : 'border-[#E9E4D8]/24'
                      }`}
                    >
                      {/* Window Header Strip */}
                      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E9E4D8]/18 bg-[#050A1C]/90">
                        <div className="flex items-center gap-2.5">
                          <span className="ss-mono text-xs text-[#FF5B1F] font-bold">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h3 className="ss-display text-2xl text-[#E9E4D8]">{project.name}</h3>
                        </div>
                        {project.platform && (
                          <span className="ss-mono text-[10px] px-2 py-0.5 border border-[#E9E4D8]/28 text-[#A6B2D0] uppercase">
                            {project.platform}
                          </span>
                        )}
                      </div>

                      {/* Clickable Shop Window Preview (unrolls full-page dialog) */}
                      <button
                        type="button"
                        onClick={() => setDialogIndex(idx)}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#050A1C] text-start cursor-pointer block"
                        aria-label={`${project.name} — ${copy.chapters.inspectSite}`}
                      >
                        <img
                          src={project.media.desktopHero}
                          alt={`${project.name} storefront preview`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050A1C]/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                        <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#050A1C]/90 border border-[#FF5B1F] ss-mono text-[11px] text-[#E9E4D8] uppercase">
                          <Maximize2 size={12} className="text-[#FF5B1F]" />
                          <span>{copy.chapters.inspectSite}</span>
                        </span>
                      </button>

                      {/* Footer Strip: summary + real live link */}
                      <div className="p-4 flex items-center justify-between gap-3 text-start">
                        <p className="text-xs text-[#A6B2D0] line-clamp-2 flex-1">
                          {pCopy?.summary || project.url}
                        </p>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 border border-[#E9E4D8]/30 ss-mono text-[11px] text-[#E9E4D8] hover:bg-[#FF5B1F] hover:border-[#FF5B1F] hover:text-[#050A1C] font-bold transition-colors"
                        >
                          <span>{copy.chapters.openLive}</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Plain DOM semantic list of all 8 live URLs for SEO & no-WebGL */}
              <nav
                aria-label={copy.chapters.allProjectsListLabel}
                className="border border-[#E9E4D8]/22 bg-[#050A1C]/85 p-5 text-start"
              >
                <div className="ss-mono text-[10px] text-[#A6B2D0] uppercase mb-3">
                  INDEX // {copy.chapters.allProjectsListLabel}
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PROJECTS.map((p, i) => (
                    <li key={p.slug}>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#E9E4D8]/85 hover:text-[#FF5B1F] transition-colors"
                      >
                        <span className="ss-mono text-[10px] text-[#FF5B1F]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{p.name}</span>
                        <ExternalLink size={11} />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 4: PROOF (VERIFIED METRICS & REAL REVIEWS ONLY)
            ------------------------------------------------------------------ */}
        <section
          id="ss-proof"
          className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto border-t-2 border-[#E9E4D8]/25"
        >
          <div className="flex items-start gap-6 lg:gap-10">
            <div className="hidden md:flex flex-col items-center gap-4 pt-2 shrink-0">
              <span className="ss-mono text-xs text-[#FF5B1F]">04</span>
              <div className="w-px h-14 bg-[#E9E4D8]/30" />
              <span className="ss-vertical-label">{copy.chapters.proofVertical}</span>
            </div>

            <div className="flex-1 flex flex-col gap-10">
              <div className="text-start max-w-2xl">
                <div className="ss-mono text-xs text-[#FF5B1F] uppercase mb-2">
                  04 // {copy.chapters.proofVertical}
                </div>
                <h2 className="ss-display text-[clamp(2.8rem,7vw,6.2rem)] text-[#E9E4D8]">
                  {copy.chapters.proofTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#A6B2D0] mt-3">
                  {copy.chapters.proofSub}
                </p>
              </div>

              {/* Brutalist 6-cell numbered metric grid */}
              <div className="grid grid-cols-2 lg:grid-cols-3 border-t-2 border-s-2 border-[#E9E4D8]/28 bg-[#050A1C]/88">
                {copy.metrics.map((m) => (
                  <div
                    key={m.num}
                    className="p-6 sm:p-8 border-e-2 border-b-2 border-[#E9E4D8]/28 flex flex-col justify-between gap-4 text-start hover:bg-[#0A1330] transition-colors"
                  >
                    <span className="ss-mono text-xs text-[#FF5B1F]">{m.num}</span>
                    <div className="ss-display ss-tabular text-[clamp(2.8rem,6vw,5.2rem)] text-[#E9E4D8] leading-none">
                      {m.value}
                    </div>
                    <p className="text-xs sm:text-sm text-[#A6B2D0] font-medium">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* 3 Verified Client Testimonials */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {copy.reviews.map((rev, i) => (
                  <blockquote
                    key={rev.author}
                    className="bg-[#0A1330]/90 border border-[#E9E4D8]/25 p-6 flex flex-col justify-between gap-5 text-start"
                  >
                    <div className="flex items-center justify-between ss-mono text-[11px] text-[#FF5B1F]">
                      <span>REV.0{i + 1}</span>
                      <span>★★★★★</span>
                    </div>
                    <p className="text-sm text-[#E9E4D8]/90 leading-relaxed">“{rev.quote}”</p>
                    <footer className="border-t border-[#E9E4D8]/16 pt-3">
                      <div className="ss-display text-2xl text-[#E9E4D8]">{rev.author}</div>
                      <div className="ss-mono text-[10px] text-[#A6B2D0] uppercase">{rev.role}</div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 5: ABOUT (ISTANBUL COORDINATES + TR·EN·AR TICKER)
            ------------------------------------------------------------------ */}
        <section
          id="ss-about"
          className="relative py-24 sm:py-32 border-t-2 border-[#E9E4D8]/25 overflow-hidden"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col gap-6 text-start bg-[#050A1C]/90 border border-[#E9E4D8]/22 p-6 sm:p-9">
                <div className="ss-mono text-xs text-[#FF5B1F] uppercase">
                  05 // {copy.chapters.aboutVertical}
                </div>
                <h2 className="ss-display text-[clamp(2.5rem,6vw,5.4rem)] text-[#E9E4D8]">
                  {copy.chapters.aboutTitle}
                </h2>
                <p className="text-base sm:text-lg text-[#E9E4D8]/90 leading-relaxed max-w-2xl">
                  {copy.chapters.aboutBody}
                </p>

                <div className="border border-[#E9E4D8]/25 bg-[#0A1330]/92 p-5 inline-flex flex-col gap-1 max-w-md">
                  <span className="ss-mono text-[10px] text-[#FF5B1F] uppercase">
                    {copy.chapters.coordsLabel}
                  </span>
                  <span className="ss-mono text-xs sm:text-sm text-[#E9E4D8]" dir="ltr">
                    {copy.chapters.coordsValue}
                  </span>
                </div>
              </div>

              {/* Static portrait fallback ONLY when WebGL is disabled (avoids duplicating the 3D Samer figure) */}
              {!webglReady && (
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="relative w-full max-w-[360px] border-2 border-[#E9E4D8]/28 bg-[#0A1330]/75 p-3">
                    <div className="flex items-center justify-between ss-mono text-[10px] text-[#A6B2D0] pb-2 mb-2 border-b border-[#E9E4D8]/18">
                      <span>SAMER ALLAHAM</span>
                      <span className="text-[#FF5B1F]">TR · EN · AR</span>
                    </div>
                    <img
                      src="/samer/poses/pose-arms.webp"
                      alt="Samer Allaham — Full-Stack E-Commerce Engineer in Istanbul"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-[380px] object-contain object-bottom bg-[#050A1C]"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Full-bleed brutalist TR · EN · AR marquee ticker */}
          <div
            aria-hidden="true"
            className="mt-16 border-y border-[#E9E4D8]/24 bg-[#0A1330]/90 py-3.5 overflow-hidden select-none"
          >
            <div className="ss-marquee-track ss-display text-3xl sm:text-4xl text-[#E9E4D8]/90">
              <span className="px-4">{copy.chapters.aboutTicker}</span>
              <span className="px-4 text-[#FF5B1F]">{copy.chapters.aboutTicker}</span>
              <span className="px-4">{copy.chapters.aboutTicker}</span>
              <span className="px-4 text-[#FF5B1F]">{copy.chapters.aboutTicker}</span>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 6: FINALE DOORWAY + EXACT EMAILJS FORM & WHATSAPP
            ------------------------------------------------------------------ */}
        <ShutterCta lang={lang} copy={copy} />
      </div>

      {/* Reusable Brutalist Footer (all existing SEO links preserved) */}
      <ShutterFooter lang={lang} />

      {/* Accessible Full-Page Project Unroll Dialog */}
      <ProjectUnrollDialog
        projects={PROJECTS}
        activeIndex={dialogIndex}
        projectCopyMap={projectCopyMap}
        copy={copy}
        onClose={() => setDialogIndex(null)}
        onSelectIndex={setDialogIndex}
      />
    </div>
  );
}
