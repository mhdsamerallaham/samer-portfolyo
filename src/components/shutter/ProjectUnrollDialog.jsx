import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { prefersReducedMotion } from '../../design/motion';

/**
 * Accessible Unroll Preview Dialog (~85vh)
 * Displays TRUE full-page tiled captures (full-tile-0.webp, full-tile-1.webp, ...)
 * with smooth manual + optional auto-scroll, Esc / arrow-key navigation, focus trap,
 * and "Siteyi aç ↗" live link.
 */
export default function ProjectUnrollDialog({
  projects,
  activeIndex,
  projectCopyMap,
  copy,
  onClose,
  onSelectIndex,
}) {
  const scrollRef = useRef(null);
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const [autoScroll, setAutoScroll] = useState(() => !prefersReducedMotion());

  const project = activeIndex != null ? projects[activeIndex] : null;
  const pCopy = project ? projectCopyMap?.[project.slug] : null;

  // Focus management & keyboard navigation (Esc, Left/Right arrows, Tab focus trap)
  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % projects.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    };
  }, [project, activeIndex, projects.length, onClose, onSelectIndex]);

  // Reset scroll to top when switching projects
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [activeIndex]);

  // Gentle auto-scroll through the full-page capture
  useEffect(() => {
    if (!project || !autoScroll || prefersReducedMotion()) return;
    let rafId = 0;
    const step = () => {
      const el = scrollRef.current;
      if (el && el.scrollHeight > el.clientHeight + 20) {
        el.scrollTop += 1.1;
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
          setAutoScroll(false);
          return;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [project, autoScroll, activeIndex]);

  if (!project) return null;

  const tiles =
    !project.needsRecapture && project.media.fullTiles?.length > 0
      ? project.media.fullTiles
      : [project.media.desktopHero];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050A1C]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ss-dialog-title"
        className="w-full max-w-[1160px] h-[86vh] bg-[#0A1330] border-2 border-[#E9E4D8]/35 flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#E9E4D8]/22 bg-[#050A1C]">
          <div className="flex items-baseline gap-3">
            <span className="ss-mono text-xs text-[#FF5B1F]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <h3 id="ss-dialog-title" className="ss-display text-2xl sm:text-3xl text-[#E9E4D8]">
              {project.name}
            </h3>
            {project.platform && (
              <span className="ss-mono text-[10px] px-2 py-0.5 border border-[#E9E4D8]/28 text-[#A6B2D0] uppercase">
                {project.platform}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {tiles.length > 0 && !project.needsRecapture && (
              <button
                type="button"
                onClick={() => setAutoScroll((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E9E4D8]/28 ss-mono text-[11px] text-[#E9E4D8] hover:border-[#FF5B1F] cursor-pointer"
              >
                {autoScroll ? <Pause size={13} /> : <Play size={13} />}
                <span>{autoScroll ? copy.chapters.dialogStopScroll : copy.chapters.dialogAutoScroll}</span>
              </button>
            )}

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ss-btn-primary px-4 py-1.5 text-xs uppercase"
            >
              <span>{copy.chapters.openLive}</span>
            </a>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={copy.chapters.dialogClose}
              className="w-9 h-9 border border-[#E9E4D8]/30 flex items-center justify-center text-[#E9E4D8] hover:border-[#FF5B1F] hover:text-[#FF5B1F] cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Full-page scrollable capture viewport */}
        <div
          ref={scrollRef}
          onWheel={() => setAutoScroll(false)}
          onTouchStart={() => setAutoScroll(false)}
          className="flex-1 overflow-y-auto bg-[#050A1C] relative"
        >
          {project.needsRecapture && (
            <div className="px-5 py-2.5 bg-[#FF5B1F]/15 border-b border-[#FF5B1F]/40 ss-mono text-xs text-[#E9E4D8]">
              {copy.chapters.heroOnlyNote}
            </div>
          )}
          <div className="w-full max-w-[1120px] mx-auto flex flex-col">
            {tiles.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt={`${project.name} — full page capture ${idx + 1}`}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-auto block select-none"
              />
            ))}
          </div>
        </div>

        {/* Bottom bar: summary + Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-t border-[#E9E4D8]/22 bg-[#050A1C]">
          <p className="text-xs sm:text-sm text-[#A6B2D0] line-clamp-1 max-w-xl text-start">
            {pCopy?.summary || project.url}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + projects.length) % projects.length)}
              className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#E9E4D8]/28 ss-mono text-[11px] text-[#E9E4D8] hover:border-[#FF5B1F] cursor-pointer"
            >
              <ChevronLeft size={14} />
              <span>{copy.chapters.dialogPrev}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % projects.length)}
              className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#E9E4D8]/28 ss-mono text-[11px] text-[#E9E4D8] hover:border-[#FF5B1F] cursor-pointer"
            >
              <span>{copy.chapters.dialogNext}</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
