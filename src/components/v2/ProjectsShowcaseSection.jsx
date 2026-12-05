import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Code2,
  Coffee,
  Grid,
  Play,
  Shirt,
  Pause,
} from 'lucide-react';
import { PROJECT_GROUPS, PROJECTS } from '../../data/projects';
import { PROJECTS_COPY } from '../../data/projectsCopy';
import { evaluateWebGLCapability, prefersReducedMotion } from '../../design/motion';
import ContourPillDock from './ContourPillDock';
import SignatureButton from './SignatureButton';

const ProjectsScene3D = lazy(() => import('./ProjectsScene3D'));

const GROUP_ICONS = {
  all: Grid,
  'restaurant-coffee': Coffee,
  hospitality: Building2,
  'fashion-ecommerce': Shirt,
  'brand-software': Code2,
};

/**
 * LazyVideoPreview — Loads WebM ONLY when parent section approaches viewport,
 * pauses immediately when scrolled out of view or reduced-motion is enabled.
 */
function LazyVideoPreview({ poster, webmSrc, alt, active, nearViewport, inView, reducedMotion }) {
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (active && inView && !reducedMotion) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [active, inView, reducedMotion, videoLoaded]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B0C0E]">
      <img
        src={poster}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top"
      />
      {nearViewport && active && !reducedMotion && webmSrc && (
        <video
          ref={videoRef}
          src={webmSrc}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          onLoadedData={() => setVideoLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

export default function ProjectsShowcaseSection({ lang = 'tr' }) {
  const isRtl = lang === 'ar';
  const copy = PROJECTS_COPY[lang] || PROJECTS_COPY.tr;

  const [selectedGroup, setSelectedGroup] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [playVideo, setPlayVideo] = useState(false);
  const [nearViewport, setNearViewport] = useState(false);
  const [inView, setInView] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1024
  );
  const [capability] = useState(() => evaluateWebGLCapability());
  const [reducedMotion] = useState(() => prefersReducedMotion());

  const sectionRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const carouselRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // IntersectionObserver for lazy WebM loading (400px rootMargin) & auto-pause offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const nearObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNearViewport(true);
      },
      { rootMargin: '400px 0px' }
    );

    const viewObs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    nearObs.observe(el);
    viewObs.observe(el);
    return () => {
      nearObs.disconnect();
      viewObs.disconnect();
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedGroup === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.group === selectedGroup);
  }, [selectedGroup]);

  const safeIndex = Math.min(activeIndex, Math.max(0, filteredProjects.length - 1));
  const activeProject = filteredProjects[safeIndex] || PROJECTS[0];

  const handleGroupChange = (groupId) => {
    setSelectedGroup(groupId);
    setActiveIndex(0);
    setPlayVideo(false);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handlePrev = () => {
    setPlayVideo(false);
    setActiveIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleNext = () => {
    setPlayVideo(false);
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handleStagePointerMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }, []);

  const handleStagePointerLeave = useCallback(() => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }, []);

  const dockItems = useMemo(
    () => [
      {
        id: 'all',
        label: copy.groups.all,
        icon: GROUP_ICONS.all,
        count: PROJECTS.length,
      },
      ...PROJECT_GROUPS.map((g) => ({
        id: g.id,
        label: copy.groups[g.id],
        icon: GROUP_ICONS[g.id],
        count: PROJECTS.filter((p) => p.group === g.id).length,
      })),
    ],
    [copy]
  );

  const handleStageKeyDown = (e) => {
    const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === nextKey) {
      e.preventDefault();
      handleNext();
    } else if (e.key === prevKey) {
      e.preventDefault();
      handlePrev();
    }
  };

  const accentHex = activeProject.brandPrimary || '#D4843E';
  const showDesktop3D = !isMobile && capability.enabled && nearViewport;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 border-t border-[#F4F0E8]/10 overflow-hidden transition-colors duration-700"
      style={{ '--v2-project-ambient': accentHex }}
    >
      {/* Dynamic Per-Project Ambient Brand Halo (strictly capped opacity so AA contrast never breaks) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(760px circle at 50% 34%, ${accentHex}30, transparent 72%)`,
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header + Contour Pill Dock */}
        <div className="flex flex-col gap-6 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="v2-tabular text-xs text-[#D4843E] block mb-2" dir="ltr">
                05 / {copy.eyebrow}
              </span>
              <h2
                className="v2-display font-extrabold text-[#F4F0E8] leading-[1.08]"
                style={{ fontSize: 'var(--v2-text-h2)' }}
              >
                {copy.title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#A6A095] max-w-md leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <ContourPillDock
            items={dockItems}
            activeId={selectedGroup}
            onChange={handleGroupChange}
            accentColor={accentHex}
            isRtl={isRtl}
            ariaLabel={copy.filter_aria}
          />
        </div>

        {/* DESKTOP 3D MONITOR GALLERY (or Fallback Static Stage) */}
        <div
          className="hidden lg:block mb-10 focus-visible:outline-2 focus-visible:outline-[#D4843E] focus-visible:outline-offset-4 rounded-2xl"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.title}
          onKeyDown={handleStageKeyDown}
        >
          <div
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            className="relative h-[460px] rounded-2xl border bg-[#0E1013]/85 overflow-hidden transition-colors duration-500"
            style={{
              borderColor: `${accentHex}55`,
              boxShadow: `inset 0 1px 0 rgba(244,240,232,0.06), 0 24px 60px -24px ${accentHex}44`,
            }}
          >
            {showDesktop3D && !playVideo ? (
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center p-8">
                    <img
                      src={activeProject.media.desktopHero}
                      alt={activeProject.name}
                      className="max-h-full rounded-lg border border-[#F4F0E8]/10 object-contain"
                    />
                  </div>
                }
              >
                <ProjectsScene3D
                  projects={filteredProjects}
                  activeIndex={safeIndex}
                  isRtl={isRtl}
                  pointerRef={pointerRef}
                  onSelect={(idx) => {
                    setPlayVideo(false);
                    setActiveIndex(idx);
                  }}
                />
              </Suspense>
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8">
                <div className="relative w-full max-w-[740px] aspect-[16/10] rounded-xl overflow-hidden border border-[#F4F0E8]/15 shadow-2xl">
                  <LazyVideoPreview
                    poster={activeProject.media.desktopHero}
                    webmSrc={activeProject.media.previewWebm}
                    alt={`${activeProject.name} — ${copy.items[activeProject.slug]?.sector || ''}`}
                    active={playVideo}
                    nearViewport={nearViewport}
                    inView={inView}
                    reducedMotion={reducedMotion}
                  />
                </div>
              </div>
            )}

            {/* Stage Top-Right Controls: Prev / Next / Live Scroll Video Toggle */}
            <div className="absolute top-4 end-4 z-20 flex items-center gap-2">
              {!reducedMotion && activeProject.media.previewWebm && (
                <button
                  type="button"
                  onClick={() => setPlayVideo((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B0C0E]/85 border border-[#F4F0E8]/15 text-xs font-semibold text-[#F4F0E8] hover:border-[#D4843E] transition-colors cursor-pointer"
                >
                  {playVideo ? <Pause size={13} /> : <Play size={13} />}
                  <span>{playVideo ? copy.mode_3d : copy.mode_video}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="p-2 rounded-md bg-[#0B0C0E]/85 border border-[#F4F0E8]/15 text-[#F4F0E8] hover:border-[#D4843E] transition-colors cursor-pointer"
              >
                {isRtl ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="p-2 rounded-md bg-[#0B0C0E]/85 border border-[#F4F0E8]/15 text-[#F4F0E8] hover:border-[#D4843E] transition-colors cursor-pointer"
              >
                {isRtl ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
              </button>
            </div>

            {/* Active Project Telemetry Strip (Real DOM) */}
            <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-[#0B0C0E]/90 border border-[#F4F0E8]/12 backdrop-blur-sm">
              <div className="flex items-center gap-4 min-w-0">
                <span className="v2-tabular text-xs font-semibold shrink-0" style={{ color: accentHex }} dir="ltr">
                  0{safeIndex + 1} / 0{filteredProjects.length}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h3 className="v2-display font-bold text-lg text-[#F4F0E8] truncate">
                      {activeProject.name}
                    </h3>
                    {activeProject.platform && (
                      <span className="px-2 py-0.5 rounded bg-[#191C21] border border-[#F4F0E8]/12 text-[11px] font-semibold text-[#F4F0E8]">
                        {activeProject.platform}
                      </span>
                    )}
                    <span className="text-xs text-[#A6A095] truncate">
                      {copy.items[activeProject.slug]?.sector}
                    </span>
                  </div>
                  <p className="text-xs text-[#A6A095] truncate mt-0.5">
                    {copy.items[activeProject.slug]?.summary}
                  </p>
                </div>
              </div>
              <SignatureButton
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="!py-2 !px-4 !text-xs shrink-0"
                icon={<ArrowUpRight size={14} className={isRtl ? '-scale-x-100' : ''} />}
              >
                {copy.visit_live}
              </SignatureButton>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET HORIZONTAL SNAP-CAROUSEL FALLBACK (< 1024px) */}
        <div
          ref={carouselRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.title}
          onKeyDown={handleStageKeyDown}
          className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 sm:-mx-8 sm:px-8 no-scrollbar mb-8 focus-visible:outline-2 focus-visible:outline-[#D4843E]"
        >
          {filteredProjects.map((proj, idx) => {
            const isCardActive = idx === safeIndex;
            const itemCopy = copy.items[proj.slug] || {};
            return (
              <article
                key={proj.slug}
                onClick={() => setActiveIndex(idx)}
                className="snap-center shrink-0 w-[86vw] sm:w-[68vw] rounded-xl border bg-[#121417] overflow-hidden flex flex-col transition-colors duration-300"
                style={{
                  borderColor: isCardActive ? `${proj.brandPrimary}88` : 'rgba(244,240,232,0.1)',
                }}
              >
                <div className="relative aspect-[16/10] w-full bg-[#0B0C0E] overflow-hidden">
                  <LazyVideoPreview
                    poster={proj.media.desktopHero}
                    webmSrc={proj.media.previewWebm}
                    alt={`${proj.name} — ${itemCopy.sector || ''}`}
                    active={isCardActive && playVideo}
                    nearViewport={nearViewport}
                    inView={inView}
                    reducedMotion={reducedMotion}
                  />
                  <span
                    className="absolute top-3 start-3 px-2 py-0.5 rounded bg-[#0B0C0E]/85 border border-[#F4F0E8]/15 v2-tabular text-[10px] text-[#F4F0E8]"
                    dir="ltr"
                  >
                    0{idx + 1} / 0{filteredProjects.length}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-2.5 flex-grow justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="v2-display font-bold text-lg text-[#F4F0E8]">{proj.name}</h3>
                      {proj.platform && (
                        <span className="px-2 py-0.5 rounded bg-[#191C21] border border-[#F4F0E8]/12 text-[10px] font-semibold text-[#F4F0E8]">
                          {proj.platform}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#D4843E] font-medium mb-1.5">
                      {itemCopy.sector}
                    </p>
                    <p className="text-xs text-[#A6A095] leading-relaxed">
                      {itemCopy.summary}
                    </p>
                  </div>
                  <div className="pt-3 mt-1 border-t border-[#F4F0E8]/8 flex items-center justify-between">
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#F4F0E8] hover:text-[#D4843E] transition-colors"
                    >
                      <span>{copy.visit_live}</span>
                      <ArrowUpRight size={14} className={isRtl ? '-scale-x-100' : ''} />
                    </a>
                    {!reducedMotion && proj.media.previewWebm && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIndex(idx);
                          setPlayVideo((v) => (isCardActive ? !v : true));
                        }}
                        className="inline-flex items-center gap-1 text-[11px] text-[#A6A095] hover:text-[#F4F0E8] cursor-pointer"
                      >
                        {isCardActive && playVideo ? <Pause size={12} /> : <Play size={12} />}
                        <span>{isCardActive && playVideo ? copy.pause : copy.preview}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* REAL DOM SEO INDEX GRID (All Filtered Projects Always Crawl-Visible as Real <a> Links) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filteredProjects.map((proj, idx) => {
            const isSelected = idx === safeIndex;
            const itemCopy = copy.items[proj.slug] || {};
            return (
              <div
                key={proj.slug}
                onClick={() => {
                  setPlayVideo(false);
                  setActiveIndex(idx);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPlayVideo(false);
                    setActiveIndex(idx);
                  }
                }}
                className="v2-card p-4 flex flex-col justify-between gap-3 cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#D4843E]"
                style={{
                  borderColor: isSelected ? `${proj.brandPrimary}88` : undefined,
                  backgroundColor: isSelected ? '#191C21' : undefined,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/20 shrink-0"
                        style={{ backgroundColor: proj.brandPrimary }}
                      />
                      <span className="v2-tabular text-[11px] text-[#78736A]" dir="ltr">
                        0{idx + 1}
                      </span>
                    </span>
                    {proj.platform && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#0B0C0E] border border-[#F4F0E8]/10 text-[#A6A095]">
                        {proj.platform}
                      </span>
                    )}
                  </div>
                  <h3 className="v2-display font-bold text-base text-[#F4F0E8] mb-1">
                    {proj.name}
                  </h3>
                  <p className="text-xs text-[#A6A095] line-clamp-2 leading-relaxed">
                    {itemCopy.summary}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#F4F0E8]/8 flex items-center justify-between text-xs">
                  <span className="text-[#78736A] truncate">
                    {itemCopy.sector}
                  </span>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-semibold text-[#D4843E] hover:text-[#E59852] shrink-0"
                  >
                    <span>{copy.live_short}</span>
                    <ArrowUpRight size={13} className={isRtl ? '-scale-x-100' : ''} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
