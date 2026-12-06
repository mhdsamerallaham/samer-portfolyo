import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  ArrowDown,
  MessageSquare,
  ExternalLink,
  Maximize2,
  Check,
  ShoppingBag,
  Gauge,
  Code2,
  Database,
  Cpu,
  Sparkles,
  Activity,
  Globe,
} from 'lucide-react';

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
import { isWebGLAvailable, prefersReducedMotion } from '../design/motion';
import { shutterAudio } from '../design/shutterAudio';

import ShutterNavbar from '../components/shutter/ShutterNavbar';
import ShutterCta from '../components/shutter/ShutterCta';
import ShutterFooter from '../components/shutter/ShutterFooter';
import ProjectUnrollDialog from '../components/shutter/ProjectUnrollDialog';
import ShutterStreetCanvas from '../components/shutter/ShutterStreetCanvas';
import CoverFlow3D from '../components/shutter/CoverFlow3D';
import SEO from '../components/SEO';

gsap.registerPlugin(ScrollTrigger);

export default function DesignPreviewD() {
  const { i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const isPreview = location.pathname.includes('design-preview');
  const lang = location.pathname.startsWith('/en')
    ? 'en'
    : location.pathname.startsWith('/ar')
    ? 'ar'
    : 'tr';
  const isRtl = lang === 'ar';
  const copy = SHUTTER_COPY[lang] || SHUTTER_COPY.tr;

  const [webglReady] = useState(() => isWebGLAvailable());
  const [hero3DReady, setHero3DReady] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [dialogIndex, setDialogIndex] = useState(null);
  const [activeShutterIdx, setActiveShutterIdx] = useState(0);
  const [projectCopyMap, setProjectCopyMap] = useState(null);

  const lenisRef = useRef(null);
  const streetStateRef = useRef({
    progress: 0,
    velocity: 0,
    pointerX: 0,
    pointerY: 0,
    docH: 1,
  });

  // Sync i18n language + HTML dir/lang
  useEffect(() => {
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
  }, [lang, isRtl, i18n]);

  // Enforce noindex, nofollow ONLY on isolated design-preview routes
  useEffect(() => {
    if (!isPreview) return;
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
  }, [isPreview]);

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

  const handleHeroReady = useCallback(() => {
    setHero3DReady(true);
  }, []);

  // Single unified RAF loop: zero forced layout reflows & zero unnecessary React re-renders during scroll
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // Cache layout metrics on mount + ResizeObserver ONLY (never read scrollHeight on scroll!)
    const metrics = { docH: 1, svcTop: 900, svcH: 1200, vh: window.innerHeight };
    const measure = () => {
      metrics.vh = window.innerHeight;
      metrics.docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      streetStateRef.current.docH = metrics.docH;
      const svcEl = document.getElementById('ss-services');
      if (svcEl) {
        metrics.svcTop = svcEl.offsetTop;
        metrics.svcH = Math.max(1, svcEl.offsetHeight);
      }
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(document.documentElement);
    }
    const remeasureTimer = setTimeout(measure, 900);

    let prevShutter = 0;

    const updateScrollState = () => {
      const y = window.scrollY;
      const p = Math.max(0, Math.min(1, y / metrics.docH));
      streetStateRef.current.progress = p;

      const relY = y + metrics.vh * 0.65 - metrics.svcTop;
      if (relY > 0 && relY < metrics.svcH + metrics.vh * 0.5) {
        const nextShutter = Math.min(7, Math.max(0, Math.floor((relY / (metrics.svcH * 0.78)) * 8)));
        if (nextShutter !== prevShutter) {
          prevShutter = nextShutter;
          setActiveShutterIdx(nextShutter);
        }
      }
    };

    // Pointer tracking for subtle 3D depth parallax (desktop pointer only)
    const onPointerMove = (e) => {
      streetStateRef.current.pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      streetStateRef.current.pointerY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!isTouch) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    // Mobile touchscreens & reduced-motion use pure 120Hz hardware native scroll (zero JS scroll hijack!)
    if (reduced || isTouch) {
      window.addEventListener('scroll', updateScrollState, { passive: true });
      updateScrollState();
      return () => {
        clearTimeout(remeasureTimer);
        if (ro) ro.disconnect();
        window.removeEventListener('resize', measure);
        window.removeEventListener('scroll', updateScrollState);
        if (!isTouch) window.removeEventListener('pointermove', onPointerMove);
        shutterAudio.dispose();
      };
    }

    // Desktop: crisp, responsive Lenis smooth wheel synced on single GSAP ticker
    const lenis = new Lenis({
      duration: 0.68,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.15,
      syncTouch: false,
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

    return () => {
      clearTimeout(remeasureTimer);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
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
      if (isPreview) {
        const dest =
          targetLang === 'tr' ? '/design-preview-d' : `/${targetLang}/design-preview-d`;
        navigate(dest);
        return;
      }
      navigate(targetLang === 'tr' ? '/' : `/${targetLang}`);
    },
    [navigate, isPreview]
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
      {isPreview ? (
        <Helmet>
          <html lang={lang} dir={isRtl ? 'rtl' : 'ltr'} />
          <title>{copy.metaTitle}</title>
          <meta name="description" content={copy.metaDesc} />
          <meta name="robots" content="noindex, nofollow" />
          <meta name="googlebot" content="noindex, nofollow" />
        </Helmet>
      ) : (
        <SEO />
      )}

      {/* Skip link for keyboard navigation */}
      <a href="#ss-main-content" className="ss-skip-link">
        {copy.skipToContent}
      </a>

      {/* Fixed Single-Context WebGL 3D Street — opaque hardware swapchain for 60 FPS */}
      {webglReady && (
        <ShutterStreetCanvas
          streetStateRef={streetStateRef}
          isRtl={isRtl}
          hoveredProjectSlug={hoveredSlug}
          onHeroReady={handleHeroReady}
        />
      )}

      {/* Isolated preview navbar (live homepage uses global Shutter Street Navbar) */}
      {isPreview && (
        <ShutterNavbar
          lang={lang}
          copy={copy}
          onJumpTo={handleJumpTo}
          onLanguageSwitch={handleLanguageSwitch}
          soundEnabled={soundEnabled}
          onToggleSound={setSoundEnabled}
        />
      )}

      {/* ====================================================================
          MAIN SCROLL CORRIDOR (Real DOM, SEO-complete, keyboard accessible)
          ==================================================================== */}
      <div id="ss-main-content" className="relative z-10">
        {/* ------------------------------------------------------------------
            CHAPTER 0 & 1: ENTRY + WHO / HERO (Zero gate, instant LCP)
            ------------------------------------------------------------------ */}
        <section
          id="ss-entry"
          className="relative min-h-[100svh] flex flex-col justify-between pt-20 sm:pt-24 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto"
        >
          {/* Static fallback poster ONLY while WebGL is unavailable or before first 3D frame */}
          {!hero3DReady && (
            <div
              aria-hidden="true"
              className={`pointer-events-none select-none absolute bottom-0 ${
                isRtl ? 'left-4 sm:left-10 lg:left-16' : 'right-4 sm:right-10 lg:right-16'
              } w-[240px] sm:w-[320px] lg:w-[400px] z-[1] transition-opacity duration-300`}
            >
              <img
                src="/samer/poses/pose-front.webp"
                alt=""
                width="659"
                height="1180"
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto object-contain"
              />
            </div>
          )}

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

          {/* Center Hero Content — on mobile sits in lower half so Samer + 3D street shine unobstructed above */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mt-auto pt-[38vh] sm:pt-10 pb-6 sm:my-auto sm:py-10">
            <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6 text-start max-sm:bg-gradient-to-t max-sm:from-[#050A1C]/92 max-sm:via-[#050A1C]/72 max-sm:to-transparent max-sm:-mx-4 max-sm:px-4 max-sm:pt-8 max-sm:pb-2">
              {/* Depth-sandwich outline echo */}
              <div
                aria-hidden="true"
                className="hidden sm:block ss-mega ss-stroke-text text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.82] -mb-3 select-none"
              >
                SHUTTER STREET
              </div>

              <h1
                className={`ss-display text-[#E9E4D8] max-w-3xl ${
                  isRtl
                    ? 'text-[clamp(2rem,5.1vw,4.75rem)] leading-[1.2]'
                    : 'text-[clamp(2.35rem,6.6vw,6.1rem)] leading-[0.92]'
                }`}
              >
                {copy.chapters.h1}
              </h1>

              <p className="text-sm sm:text-lg text-[#E9E4D8]/88 max-w-xl leading-relaxed bg-[#050A1C]/65 border-s-2 border-[#FF5B1F] ps-3.5 py-1">
                {copy.chapters.lead}
              </p>

              {/* Two clear CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2">
                <button
                  type="button"
                  onClick={() => handleJumpTo('ss-finale')}
                  className="ss-btn-primary px-5 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm uppercase"
                >
                  <span>{copy.chapters.ctaPrimary}</span>
                  <ArrowUpRight size={16} />
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ss-btn-ghost px-4 sm:px-6 py-3.5 sm:py-4 text-xs sm:text-sm uppercase"
                >
                  <MessageSquare size={15} />
                  <span>{copy.chapters.ctaWhatsapp}</span>
                </a>
              </div>
            </div>

            {/* Right lower corner: Spinning Circular Badge (desktop/tablet) */}
            <div className="hidden sm:flex lg:col-span-5 lg:justify-end items-end">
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
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E4D8]/22 pt-3 ss-mono text-[11px] text-[#A6B2D0]">
            <span>{copy.chapters.scrollHint}</span>
            <span className="text-[#E9E4D8]">SHOPIFY · İKAS · REACT · API</span>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 2: ÇÖZÜMLER & HİZMETLER (Interactive 3D Service Cards + Shutters)
            Left 8-col card grid leaves right stage open for Samer's live 3D figure!
            ------------------------------------------------------------------ */}
        <section
          id="ss-services"
          className="relative pt-48 sm:pt-32 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto border-t-2 border-[#E9E4D8]/25"
        >
          {/* Giant scaling numeral behind chapter */}
          <div
            aria-hidden="true"
            className={`pointer-events-none select-none sticky top-24 h-0 overflow-visible flex ${
              isRtl ? 'justify-start' : 'justify-end'
            } z-0`}
          >
            <span className="ss-mega text-[clamp(9rem,24vw,22rem)] text-[#FF5B1F]/[0.14] leading-none">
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

            <div className="flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 8 cols: Eyebrow, Heading, Subtitle + 8 Interactive 3D Service Cards */}
              <div className="lg:col-span-8 flex flex-col gap-8">
                <div className="text-start max-w-2xl">
                  <div className="inline-flex items-center gap-2 ss-mono text-xs text-[#FF5B1F] uppercase mb-2">
                    <span className="w-2 h-2 bg-[#FF5B1F]" />
                    <span>{copy.chapters.servicesEyebrow}</span>
                  </div>
                  <h2 className="ss-display text-[clamp(2.8rem,6.5vw,5.8rem)] text-[#E9E4D8]">
                    {copy.chapters.servicesTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-[#E9E4D8]/80 mt-3 max-w-xl leading-relaxed">
                    {copy.chapters.servicesSub}
                  </p>
                </div>

                {/* MOBILE ONLY (< 768px): 8 Services in Finger-Drag 3D CoverFlow Deck */}
                <div className="md:hidden">
                  <CoverFlow3D
                    items={copy.services}
                    isRtl={isRtl}
                    cardWidthClass="w-[295px]"
                    cardHeightClass="h-[395px]"
                    getLabel={(svc) => `${svc.num} ${svc.title}`}
                    getSublabel={(svc) => svc.price}
                    onActiveChange={(idx) => {
                      setActiveShutterIdx(idx);
                      shutterAudio.playShutterClatter();
                    }}
                    renderCard={(svc, idx, isCenter) => {
                      const ServiceIcon =
                        [ShoppingBag, Gauge, Code2, Database, Cpu, Sparkles, Activity, Globe][idx] ||
                        Code2;
                      const svcWaHref =
                        'https://wa.me/905394611684?text=' +
                        encodeURIComponent(
                          lang === 'ar'
                            ? `مرحباً سامر، أود الاستفسار عن خدمة "${svc.title}" (${svc.price}).`
                            : lang === 'en'
                            ? `Hi Samer, I would like a quote for "${svc.title}" (${svc.price}).`
                            : `Merhaba Samer, "${svc.title}" (${svc.price}) hizmetiniz hakkında bilgi ve teklif almak istiyorum.`
                        );
                      return (
                        <div
                          className={`w-full h-full flex flex-col justify-between gap-3 p-5 text-start border-2 overflow-hidden ${
                            isCenter
                              ? 'bg-[#0A1436]/96 border-[#FF5B1F] shadow-[0_24px_60px_-12px_rgba(255,91,31,0.42)]'
                              : 'bg-[#08102A]/90 border-[#E9E4D8]/26'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute top-0 inset-x-0 h-[3px] ${
                              isCenter ? 'bg-[#FF5B1F]' : 'bg-[#E9E4D8]/25'
                            }`}
                          />

                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="w-10 h-10 shrink-0 border border-[#FF5B1F]/55 bg-[#FF5B1F]/12 flex items-center justify-center text-[#FF5B1F]">
                                <ServiceIcon size={19} />
                              </span>
                              <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                  <span className="ss-mono text-[11px] font-bold text-[#FF5B1F]">
                                    {svc.num}
                                  </span>
                                  {svc.recommended && (
                                    <span className="ss-mono text-[9px] font-bold px-1.5 py-0.5 bg-[#FF5B1F] text-[#050A1C] uppercase">
                                      {lang === 'tr' ? 'ÖNERİLEN' : lang === 'ar' ? 'الأكثر طلباً' : 'POPULAR'}
                                    </span>
                                  )}
                                </div>
                                <span className="ss-mono text-[10px] text-[#A6B2D0] uppercase">
                                  {svc.tag}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2">
                            <h3 className="ss-display text-[1.75rem] text-[#E9E4D8] leading-[0.95]">
                              {svc.title}
                            </h3>
                            <div className="inline-flex items-baseline py-1 px-2.5 bg-[#050A1C]/90 border border-[#FF5B1F]/55 self-start">
                              <span className="ss-mono ss-tabular text-xs font-bold text-[#E9E4D8]">
                                {svc.price}
                              </span>
                            </div>
                            <p className="text-xs text-[#A6B2D0] leading-relaxed line-clamp-2">
                              {svc.desc}
                            </p>
                          </div>

                          {svc.features && (
                            <ul className="flex flex-col gap-1.5 pt-2 border-t border-[#E9E4D8]/16">
                              {svc.features.map((feat) => (
                                <li
                                  key={feat}
                                  className="flex items-start gap-2 text-[11px] text-[#E9E4D8]/90 leading-snug"
                                >
                                  <Check size={13} className="text-[#FF5B1F] shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="pt-2.5 border-t border-[#E9E4D8]/18 flex items-center gap-2">
                            <a
                              href={svcWaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ss-btn-primary flex-1 py-2 px-3 text-[11px] uppercase"
                            >
                              <span>
                                {lang === 'tr'
                                  ? 'Teklif Al'
                                  : lang === 'ar'
                                  ? 'اطلب عرضاً'
                                  : 'Get Quote'}
                              </span>
                            </a>
                            <Link
                              to={svc.route}
                              className="ss-btn-ghost py-2 px-3 ss-mono text-[11px] uppercase"
                            >
                              <span>
                                {lang === 'tr' ? 'Detay' : lang === 'ar' ? 'التفاصيل' : 'Details'}
                              </span>
                              <ArrowUpRight size={13} />
                            </Link>
                          </div>
                        </div>
                      );
                    }}
                  />
                </div>

                {/* DESKTOP / LAPTOP (>= 768px): Original 2-Column 3D-Tilting Service Cards Grid */}
                <div className="hidden md:grid md:grid-cols-2 gap-5">
                  {copy.services.map((svc, idx) => {
                    const isActive = idx <= activeShutterIdx;
                    const ServiceIcon =
                      [ShoppingBag, Gauge, Code2, Database, Cpu, Sparkles, Activity, Globe][idx] ||
                      Code2;
                    const svcWaHref =
                      'https://wa.me/905394611684?text=' +
                      encodeURIComponent(
                        lang === 'ar'
                          ? `مرحباً سامر، أود الاستفسار عن خدمة "${svc.title}" (${svc.price}).`
                          : lang === 'en'
                          ? `Hi Samer, I would like a quote for "${svc.title}" (${svc.price}).`
                          : `Merhaba Samer, "${svc.title}" (${svc.price}) hizmetiniz hakkında bilgi ve teklif almak istiyorum.`
                      );
                    return (
                      <div
                        key={svc.num}
                        onMouseEnter={() => {
                          setActiveShutterIdx(idx);
                          shutterAudio.playShutterClatter();
                        }}
                        className={`ss-service-card-3d group relative flex flex-col justify-between gap-4 p-6 text-start border-2 overflow-hidden ${
                          svc.recommended
                            ? 'bg-[#0C173B]/94 border-[#FF5B1F] shadow-[0_18px_40px_-14px_rgba(255,91,31,0.38)]'
                            : isActive
                            ? 'bg-[#09122E]/94 border-[#FF5B1F]/70 shadow-[0_14px_34px_-14px_rgba(255,91,31,0.28)]'
                            : 'bg-[#08102A]/92 border-[#E9E4D8]/26'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-0 inset-x-0 h-[3px] transition-opacity duration-200 ${
                            svc.recommended || isActive
                              ? 'bg-[#FF5B1F] opacity-100'
                              : 'bg-[#FF5B1F] opacity-0 group-hover:opacity-100'
                          }`}
                        />

                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="w-11 h-11 shrink-0 border border-[#FF5B1F]/55 bg-[#FF5B1F]/12 flex items-center justify-center text-[#FF5B1F] group-hover:bg-[#FF5B1F] group-hover:text-[#050A1C] transition-colors">
                              <ServiceIcon size={20} />
                            </span>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                <span className="ss-mono text-[11px] font-bold text-[#FF5B1F]">
                                  {svc.num}
                                </span>
                                {svc.recommended && (
                                  <span className="ss-mono text-[9px] font-bold px-1.5 py-0.5 bg-[#FF5B1F] text-[#050A1C] uppercase">
                                    {lang === 'tr' ? 'ÖNERİLEN' : lang === 'ar' ? 'الأكثر طلباً' : 'POPULAR'}
                                  </span>
                                )}
                              </div>
                              <span className="ss-mono text-[10px] text-[#A6B2D0] uppercase">
                                {svc.tag}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <h3 className="ss-display text-[2.05rem] text-[#E9E4D8] leading-[0.95] group-hover:text-[#FF5B1F] transition-colors">
                            {svc.title}
                          </h3>
                          <div className="inline-flex items-baseline gap-2 py-1.5 px-3 bg-[#050A1C]/90 border border-[#FF5B1F]/45 self-start">
                            <span className="ss-mono ss-tabular text-base font-bold text-[#E9E4D8]">
                              {svc.price}
                            </span>
                          </div>
                          <p className="text-sm text-[#A6B2D0] leading-relaxed">{svc.desc}</p>
                        </div>

                        {svc.features && (
                          <ul className="flex flex-col gap-1.5 pt-2 border-t border-[#E9E4D8]/14">
                            {svc.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-xs text-[#E9E4D8]/88 leading-snug"
                              >
                                <Check size={14} className="text-[#FF5B1F] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="pt-3 border-t border-[#E9E4D8]/16 flex items-center gap-2">
                          <a
                            href={svcWaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ss-btn-primary flex-1 py-2.5 px-3 text-[11px] uppercase"
                          >
                            <span>
                              {lang === 'tr'
                                ? 'Teklif Al'
                                : lang === 'ar'
                                ? 'اطلب عرضاً'
                                : 'Get Quote'}
                            </span>
                          </a>
                          <Link
                            to={svc.route}
                            className="ss-btn-ghost py-2.5 px-3 ss-mono text-[11px] uppercase"
                          >
                            <span>
                              {lang === 'tr' ? 'Detay' : lang === 'ar' ? 'التفاصيل' : 'Details'}
                            </span>
                            <ArrowUpRight size={13} />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right 4 cols intentionally open so Samer's interactive 3D figure stands right beside the cards */}
              <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 3: SELECTED WORK (3D FLIP CARDS + SEQUENTIAL 3D POP-OUT SCREENS)
            Wide center gap lets the 3D screens glide forward left/right as you scroll!
            ------------------------------------------------------------------ */}
        <section
          id="ss-work"
          className="relative pt-48 sm:pt-32 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto border-t-2 border-[#E9E4D8]/25"
        >
          <div className="flex items-start gap-6 lg:gap-10">
            <div className="hidden md:flex flex-col items-center gap-4 pt-2 shrink-0">
              <span className="ss-mono text-xs text-[#FF5B1F]">03</span>
              <div className="w-px h-14 bg-[#E9E4D8]/30" />
              <span className="ss-vertical-label">{copy.chapters.workVertical}</span>
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-12">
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

              {/* MOBILE ONLY (< 768px): 8 Live Projects in Finger-Drag 3D CoverFlow Deck */}
              <div className="md:hidden">
                <CoverFlow3D
                  items={PROJECTS}
                  isRtl={isRtl}
                  cardWidthClass="w-[295px]"
                  cardHeightClass="h-[385px]"
                  getLabel={(p) => p.name}
                  getSublabel={(p) => projectCopyMap?.[p.slug]?.sector || p.platform || p.languages.join(' · ')}
                  onActiveChange={(_, project) => {
                    setHoveredSlug(project.slug);
                  }}
                  renderCard={(project, idx, isCenter) => {
                    const pCopy = projectCopyMap?.[project.slug];
                    return (
                      <article
                        className={`w-full h-full flex flex-col overflow-hidden border-2 transition-colors ${
                          isCenter
                            ? 'bg-[#0A1330]/96 border-[#FF5B1F] shadow-[0_26px_64px_-12px_rgba(255,91,31,0.42)]'
                            : 'bg-[#08102A]/90 border-[#E9E4D8]/26'
                        }`}
                      >
                        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E9E4D8]/18 bg-[#050A1C]/92">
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

                        <button
                          type="button"
                          onClick={() => setDialogIndex(idx)}
                          className="relative flex-1 w-full overflow-hidden bg-[#050A1C] cursor-pointer block"
                          aria-label={`${project.name} — ${copy.chapters.inspectSite}`}
                        >
                          <img
                            src={project.media.desktopHero}
                            alt={`${project.name} storefront preview`}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="w-full h-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#050A1C]/88 via-transparent to-transparent" />
                          <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#050A1C]/90 border border-[#FF5B1F] ss-mono text-[10px] text-[#E9E4D8] uppercase">
                            <Maximize2 size={11} className="text-[#FF5B1F]" />
                            <span>{copy.chapters.inspectSite}</span>
                          </span>
                        </button>

                        <div className="p-4 flex items-center justify-between gap-3 text-start bg-[#050A1C]/88 border-t border-[#E9E4D8]/16">
                          <p className="text-xs text-[#A6B2D0] line-clamp-2 flex-1">
                            {pCopy?.summary || project.url}
                          </p>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 ss-btn-primary px-3 py-2 text-[11px] uppercase"
                          >
                            <span>{copy.chapters.openLive}</span>
                          </a>
                        </div>
                      </article>
                    );
                  }}
                />
              </div>

              {/* DESKTOP / LAPTOP (>= 768px): Original Staggered 2-Column 3D Flip Project Cards */}
              <div className="hidden md:grid md:grid-cols-2 md:gap-6 lg:gap-x-44 lg:gap-y-16">
                {PROJECTS.map((project, idx) => {
                  const pCopy = projectCopyMap?.[project.slug];
                  const isHovered = hoveredSlug === project.slug;
                  return (
                    <article
                      key={project.slug}
                      onMouseEnter={() => setHoveredSlug(project.slug)}
                      onMouseLeave={() => setHoveredSlug(null)}
                      className={`ss-flip-scene ${idx % 2 === 1 ? 'md:mt-16' : ''}`}
                    >
                      <div className="ss-flip-inner">
                        {/* FRONT FACE */}
                        <div
                          className={`ss-flip-face ss-flip-front bg-[#0A1330]/90 border-2 transition-colors ${
                            isHovered
                              ? 'border-[#FF5B1F] shadow-[0_0_40px_rgba(255,91,31,0.25)]'
                              : 'border-[#E9E4D8]/26'
                          }`}
                        >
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

                          <div className="relative flex-1 bg-[#050A1C]">
                            <img
                              src={project.media.desktopHero}
                              alt={`${project.name} storefront preview`}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050A1C]/85 via-transparent to-transparent" />
                            <div className="ss-flip-z absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
                              <span className="ss-mono text-[10px] text-[#E9E4D8]/90 uppercase bg-[#050A1C]/85 border border-[#E9E4D8]/25 px-2.5 py-1">
                                {pCopy?.sector || project.languages.join(' · ')}
                              </span>
                              <span className="ss-mono text-[10px] text-[#050A1C] bg-[#FF5B1F] font-bold px-2.5 py-1 uppercase">
                                {copy.chapters.flipHint}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* BACK FACE */}
                        <div className="ss-flip-face ss-flip-back bg-[#0A1330]/96 border-2 border-[#FF5B1F] p-6 justify-between text-start">
                          <div className="ss-flip-z flex flex-col gap-3">
                            <div className="flex items-center justify-between border-b border-[#E9E4D8]/20 pb-3">
                              <span className="ss-mono text-xs text-[#FF5B1F] font-bold">
                                {String(idx + 1).padStart(2, '0')} // {project.languages.join(' · ')}
                              </span>
                              {project.platform && (
                                <span className="ss-mono text-[10px] px-2 py-0.5 border border-[#FF5B1F]/60 text-[#E9E4D8] uppercase">
                                  {project.platform}
                                </span>
                              )}
                            </div>

                            <h3 className="ss-display text-4xl text-[#E9E4D8]">{project.name}</h3>
                            {pCopy?.sector && (
                              <div className="ss-mono text-[11px] text-[#FF5B1F] uppercase">
                                {pCopy.sector}
                              </div>
                            )}
                            <p className="text-sm text-[#E9E4D8]/85 leading-relaxed mt-1">
                              {pCopy?.summary || project.url}
                            </p>
                          </div>

                          <div className="ss-flip-z flex flex-wrap items-center gap-3 pt-4 border-t border-[#E9E4D8]/20">
                            <button
                              type="button"
                              onClick={() => setDialogIndex(idx)}
                              className="ss-btn-primary px-4 py-2.5 text-xs uppercase flex-1"
                            >
                              <Maximize2 size={13} />
                              <span>{copy.chapters.inspectSite}</span>
                            </button>
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ss-btn-ghost px-4 py-2.5 text-xs ss-mono uppercase"
                            >
                              <span>{copy.chapters.openLive}</span>
                            </a>
                          </div>
                        </div>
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
          className="relative pt-48 sm:pt-32 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto border-t-2 border-[#E9E4D8]/25"
        >
          <div className="flex items-start gap-6 lg:gap-10">
            <div className="hidden md:flex flex-col items-center gap-4 pt-2 shrink-0">
              <span className="ss-mono text-xs text-[#FF5B1F]">04</span>
              <div className="w-px h-14 bg-[#E9E4D8]/30" />
              <span className="ss-vertical-label">{copy.chapters.proofVertical}</span>
            </div>

            <div className="flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 flex flex-col gap-10">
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
                <div className="grid grid-cols-2 sm:grid-cols-3 border-t-2 border-s-2 border-[#E9E4D8]/28 bg-[#050A1C]/88">
                  {copy.metrics.map((m) => (
                    <div
                      key={m.num}
                      className="p-5 sm:p-6 border-e-2 border-b-2 border-[#E9E4D8]/28 flex flex-col justify-between gap-3 text-start hover:bg-[#0A1330] transition-colors"
                    >
                      <span className="ss-mono text-xs text-[#FF5B1F]">{m.num}</span>
                      <div className="ss-display ss-tabular text-[clamp(2.4rem,4.6vw,4.2rem)] text-[#E9E4D8] leading-none">
                        {m.value}
                      </div>
                      <p className="text-xs text-[#A6B2D0] font-medium">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* 3 Verified Client Testimonials */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {copy.reviews.map((rev, i) => (
                    <blockquote
                      key={rev.author}
                      className="bg-[#0A1330]/90 border border-[#E9E4D8]/25 p-5 flex flex-col justify-between gap-4 text-start"
                    >
                      <div className="flex items-center justify-between ss-mono text-[11px] text-[#FF5B1F]">
                        <span>REV.0{i + 1}</span>
                        <span>★★★★★</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#E9E4D8]/90 leading-relaxed">“{rev.quote}”</p>
                      <footer className="border-t border-[#E9E4D8]/16 pt-3">
                        <div className="ss-display text-2xl text-[#E9E4D8]">{rev.author}</div>
                        <div className="ss-mono text-[10px] text-[#A6B2D0] uppercase">{rev.role}</div>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>

              {/* Right 4 cols open for Samer's interactive 3D figure */}
              <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 5: ABOUT (ISTANBUL COORDINATES + TR·EN·AR TICKER)
            ------------------------------------------------------------------ */}
        <section
          id="ss-about"
          className="relative pt-48 sm:pt-32 pb-20 sm:pb-32 border-t-2 border-[#E9E4D8]/25 overflow-hidden"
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

      {/* Isolated preview footer & WhatsApp (live homepage uses global ShutterFooter & WhatsAppButton) */}
      {isPreview && <ShutterFooter lang={lang} />}

      {isPreview && (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.chapters.ctaWhatsapp}
          title="WhatsApp (+90 539 461 16 84)"
          className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-[#050A1C] font-bold px-4 py-3.5 border-2 border-[#050A1C] shadow-[0_12px_30px_rgba(37,211,102,0.42)] transition-transform duration-150 hover:scale-105 active:scale-95"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#050A1C] opacity-55" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#050A1C]" />
          </span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          </svg>
          <span className="hidden sm:inline ss-mono text-xs uppercase tracking-wider">
            WhatsApp
          </span>
        </a>
      )}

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
