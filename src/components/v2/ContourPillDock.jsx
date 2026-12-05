import { useEffect, useRef, useState } from 'react';

/**
 * ContourPillDock — Derived from Pinterest Ref 5:
 * Dark obsidian pill bar with a continuous copper (#D4843E) contour arch wrapping the active tab
 * and a single copper indicator dot below. Tactile dark hardware depth, full keyboard & RTL support.
 */
export default function ContourPillDock({
  items,
  activeId,
  onChange,
  accentColor = '#D4843E',
  isRtl = false,
  ariaLabel = 'Filter categories',
}) {
  const containerRef = useRef(null);
  const buttonRefs = useRef({});
  const [arch, setArch] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const updateArch = () => {
      const activeBtn = buttonRefs.current[activeId];
      if (!activeBtn) return;
      setArch({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        ready: true,
      });
    };

    updateArch();
    window.addEventListener('resize', updateArch, { passive: true });
    return () => window.removeEventListener('resize', updateArch);
  }, [activeId, items]);

  const handleKeyDown = (e, idx) => {
    const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';
    let targetIdx = null;
    if (e.key === nextKey) targetIdx = (idx + 1) % items.length;
    else if (e.key === prevKey) targetIdx = (idx - 1 + items.length) % items.length;
    else if (e.key === 'Home') targetIdx = 0;
    else if (e.key === 'End') targetIdx = items.length - 1;

    if (targetIdx !== null) {
      e.preventDefault();
      const targetItem = items[targetIdx];
      onChange(targetItem.id);
      buttonRefs.current[targetItem.id]?.focus();
    }
  };

  return (
    <div className="w-full overflow-x-auto pb-1 no-scrollbar">
      <div
        ref={containerRef}
        role="tablist"
        aria-label={ariaLabel}
        className="relative inline-flex items-center gap-1 p-1.5 rounded-full bg-[#121417] border border-[#F4F0E8]/10 shadow-[inset_0_1px_0_rgba(244,240,232,0.06),0_12px_32px_-12px_rgba(0,0,0,0.75)] min-w-max"
      >
        {/* Continuous Flowing Accent Contour Arch */}
        {arch.ready && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 rounded-full transition-all duration-300"
            style={{
              left: `${arch.left}px`,
              width: `${arch.width}px`,
              backgroundColor: 'rgba(25, 28, 33, 0.92)',
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 0 0 1px ${accentColor}88, 0 6px 20px -8px ${accentColor}66`,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        )}

        {items.map((item, idx) => {
          const isActive = item.id === activeId;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4843E] focus-visible:outline-offset-2 ${
                isActive ? 'text-[#F4F0E8]' : 'text-[#A6A095] hover:text-[#F4F0E8]'
              }`}
            >
              {Icon && (
                <Icon
                  size={15}
                  strokeWidth={1.75}
                  style={{ color: isActive ? accentColor : undefined }}
                  className="shrink-0 transition-colors"
                />
              )}
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span className="v2-tabular text-[10px] opacity-65" dir="ltr">
                  {item.count}
                </span>
              )}
              {/* Signature single indicator dot */}
              <span
                aria-hidden="true"
                className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full transition-all duration-200 ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                }`}
                style={{ backgroundColor: accentColor }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
