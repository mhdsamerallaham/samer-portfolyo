import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION, prefersReducedMotion } from '../../design/motion';

gsap.registerPlugin(ScrollTrigger);

/**
 * SplitReveal — Masked line-by-line typographic entrance (SplitText pattern without paid plugin).
 * Preserves 100% real semantic DOM text; bypassed cleanly when prefers-reduced-motion is active.
 */
export default function SplitReveal({
  lines,
  as = 'h2',
  className = '',
  style,
  highlightIndex = -1,
  highlightClass = 'text-[#D4843E]',
  immediate = false,
}) {
  const ref = useRef(null);
  const Tag = as;

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const innerLines = ref.current.querySelectorAll('.split-line-inner');
    if (!innerLines.length) return;

    const ctx = gsap.context(() => {
      const animVars = {
        yPercent: 0,
        opacity: 1,
        duration: MOTION.duration.reveal,
        ease: MOTION.ease.outExpo,
        stagger: 0.085,
        clearProps: 'transform,opacity',
      };

      if (immediate) {
        gsap.fromTo(innerLines, { yPercent: 105, opacity: 0 }, animVars);
      } else {
        gsap.fromTo(
          innerLines,
          { yPercent: 105, opacity: 0 },
          {
            ...animVars,
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [lines, immediate]);

  const list = Array.isArray(lines) ? lines : [lines];

  return (
    <Tag ref={ref} className={className} style={style}>
      {list.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <span
            className={`split-line-inner block ${i === highlightIndex ? highlightClass : ''}`}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
