import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../design/motion';

/**
 * CustomCursor — Architectural precision copper dot + lagged outer ring.
 * Desktop pointer-fine only; automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
    if (!isFinePointer) return;

    // Defer enabling until first real pointer move so headless/keyboard sessions never show a stray dot
    let active = false;
    let rafId = null;
    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let isHovering = false;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!active) {
        active = true;
        ring.x = pos.x;
        ring.y = pos.y;
        setEnabled(true);
      }
      const target = e.target;
      isHovering = Boolean(
        target?.closest?.('a, button, [role="button"], [role="tab"], input, select, textarea')
      );
    };

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${isHovering ? 0.6 : 1})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${isHovering ? 1.55 : 1})`;
        ringRef.current.style.borderColor = isHovering
          ? 'rgba(212, 132, 62, 0.9)'
          : 'rgba(244, 240, 232, 0.28)';
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border transition-[border-color] duration-200 will-change-transform"
        style={{ borderColor: 'rgba(244, 240, 232, 0.28)' }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#D4843E] will-change-transform"
      />
    </div>
  );
}
