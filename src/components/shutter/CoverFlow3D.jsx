import { useEffect, useRef, useState } from 'react';

/**
 * Continuous Finger-Scrub & Drag 3D CoverFlow Deck (zero arrow buttons!)
 * - Dragging with finger or mouse scrubs smoothly across 1 or multiple cards live at 60fps.
 * - Releasing applies natural momentum fling and springs cleanly to the nearest card.
 * - Tapping any side angled card or top index item jumps directly to it.
 * - Uses `touch-action: pan-y` so vertical page scrolling is never blocked.
 */
export default function CoverFlow3D({
  items,
  renderCard,
  getLabel,
  getSublabel,
  onActiveChange,
  cardWidthClass = 'w-[285px] sm:w-[370px]',
  cardHeightClass = 'h-[375px] sm:h-[400px]',
  isRtl = false,
}) {
  const count = items.length;
  const [pos, setPos] = useState(0); // continuous floating-point index
  const [dragging, setDragging] = useState(false);

  const posRef = useRef(0);
  const targetRef = useRef(0);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startPos: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
  });
  const lastReportedIdx = useRef(0);
  const rafRef = useRef(0);

  const wrapIdx = (v) => ((Math.round(v) % count) + count) % count;

  // On-demand spring RAF loop — runs ONLY while animating, 0% CPU when idle!
  const startSpring = () => {
    if (rafRef.current) return;
    const tick = () => {
      if (dragRef.current.active) {
        rafRef.current = 0;
        return;
      }
      const diff = targetRef.current - posRef.current;
      if (Math.abs(diff) > 0.002) {
        posRef.current += diff * 0.2;
        setPos(posRef.current);
        const currIdx = wrapIdx(posRef.current);
        if (currIdx !== lastReportedIdx.current) {
          lastReportedIdx.current = currIdx;
          if (onActiveChange) onActiveChange(currIdx, items[currIdx]);
        }
        rafRef.current = requestAnimationFrame(tick);
      } else {
        posRef.current = targetRef.current;
        setPos(posRef.current);
        const currIdx = wrapIdx(posRef.current);
        if (currIdx !== lastReportedIdx.current) {
          lastReportedIdx.current = currIdx;
          if (onActiveChange) onActiveChange(currIdx, items[currIdx]);
        }
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const jumpToIndex = (idx) => {
    const currWrapped = ((posRef.current % count) + count) % count;
    let delta = idx - currWrapped;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    targetRef.current = Math.round(posRef.current + delta);
    startSpring();
  };

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startPos: posRef.current,
      lastX: e.clientX,
      lastTime: e.timeStamp || 0,
      velocity: 0,
      moved: false,
      captured: false,
    };
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 8) {
      d.moved = true;
      setDragging(true);
      if (!d.captured) {
        d.captured = true;
        try {
          e.currentTarget.setPointerCapture(d.pointerId);
        } catch {
          // ignore
        }
      }
    }
    if (!d.moved) return;

    const now = e.timeStamp || d.lastTime + 16;
    const dt = Math.max(8, now - d.lastTime);
    const stepDx = e.clientX - d.lastX;
    const dir = isRtl ? 1 : -1;
    const pxPerCard = window.innerWidth < 640 ? 120 : 170;
    d.velocity = (stepDx * dir) / pxPerCard / (dt / 16.67);
    d.lastX = e.clientX;
    d.lastTime = now;

    posRef.current = d.startPos + (dx * dir) / pxPerCard;
    targetRef.current = posRef.current;
    setPos(posRef.current);
  };

  const endDrag = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    setDragging(false);
    if (d.captured) {
      d.captured = false;
      try {
        if (d.pointerId != null) e.currentTarget.releasePointerCapture(d.pointerId);
      } catch {
        // ignore
      }
    }
    if (d.moved) {
      const fling = Math.max(-3.5, Math.min(3.5, d.velocity * 4.2));
      targetRef.current = Math.round(posRef.current + fling);
      startSpring();
      // Keep `moved = true` for 1 tick so onClickCapture cancels accidental tap after drag
      setTimeout(() => {
        dragRef.current.moved = false;
      }, 60);
    }
  };

  const handleClickCapture = (e) => {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const activeIdx = wrapIdx(pos);

  return (
    <div className="w-full flex flex-col gap-4 select-none">
      {/* Top horizontal index strip — tap any item to glide directly to it */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2 border-b border-[#E9E4D8]/16">
        {items.map((item, idx) => {
          const isCurr = idx === activeIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => jumpToIndex(idx)}
              className={`shrink-0 flex flex-col text-start transition-all duration-200 pb-1.5 border-b-2 cursor-pointer ${
                isCurr
                  ? 'border-[#FF5B1F] opacity-100'
                  : 'border-transparent opacity-45 hover:opacity-80'
              }`}
            >
              <span className="text-xs font-bold text-[#E9E4D8] whitespace-nowrap">
                {getLabel(item, idx)}
              </span>
              {getSublabel && (
                <span className="ss-mono text-[10px] text-[#A6B2D0] whitespace-nowrap">
                  {getSublabel(item, idx)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Continuous 3D Perspective CoverFlow Stage (touch + mouse drag, zero arrow buttons) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={handleClickCapture}
        className={`relative w-full ${cardHeightClass} flex items-center justify-center overflow-hidden ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          perspective: '1250px',
          perspectiveOrigin: '50% 50%',
          touchAction: 'pan-y',
        }}
      >
        {items.map((item, idx) => {
          // Continuous shortest circular signed offset from floating `pos`
          const normPos = ((pos % count) + count) % count;
          let offset = idx - normPos;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;

          const absOff = Math.abs(offset);
          if (absOff > 3.4) return null;

          const dirSign = isRtl ? -1 : 1;
          const v = offset * dirSign;
          const sign = v === 0 ? 0 : v > 0 ? 1 : -1;

          // Smooth continuous CoverFlow curve:
          // center (absOff=0) -> flat 0deg, forward +55px
          // sides -> smoothly angle inward to +-56deg and tuck tightly beside center
          const angleFactor = Math.min(1, absOff);
          const rotateY = -sign * angleFactor * 56;
          const translateX =
            absOff <= 1
              ? v * 205
              : sign * (205 + (absOff - 1) * 95);
          const translateZ = 55 - angleFactor * 185 - Math.max(0, absOff - 1) * 55;
          const scale = 1 - angleFactor * 0.14 - Math.max(0, absOff - 1) * 0.07;
          const opacity = Math.max(0.28, 1 - angleFactor * 0.18 - Math.max(0, absOff - 1) * 0.24);
          const zIndex = Math.round(40 - absOff * 10);
          const isCenter = absOff < 0.35;

          return (
            <div
              key={idx}
              onClick={() => {
                if (!dragRef.current.moved && !isCenter) {
                  jumpToIndex(idx);
                }
              }}
              style={{
                transform: `translate3d(${translateX.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                opacity: Number(opacity.toFixed(3)),
                zIndex,
                transformStyle: 'preserve-3d',
              }}
              className={`absolute ${cardWidthClass} ${cardHeightClass} ${
                isCenter ? '' : 'cursor-pointer'
              }`}
            >
              <div className={`w-full h-full ${isCenter ? '' : 'pointer-events-none'}`}>
                {renderCard(item, idx, isCenter)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle tactile progress dots (tap any dot directly, zero arrow buttons) */}
      <div className="flex items-center justify-center gap-2 pt-1">
        {items.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Item ${idx + 1}`}
            onClick={() => jumpToIndex(idx)}
            className={`h-1.5 transition-all duration-200 cursor-pointer ${
              idx === activeIdx
                ? 'w-7 bg-[#FF5B1F]'
                : 'w-2 bg-[#E9E4D8]/28 hover:bg-[#E9E4D8]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
