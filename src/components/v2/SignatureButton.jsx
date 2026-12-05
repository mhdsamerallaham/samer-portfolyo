import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MOTION, prefersReducedMotion } from '../../design/motion';

/**
 * SignatureButton — Emil Kowalski tactile micro-interactions:
 * - Capped 6px magnetic pull on pointer move (desktop only, bypassed on reduced motion)
 * - Liquid copper fill on hover + crisp active:scale(0.97) press
 * - Accessible focus-visible ring & disabled state
 */
export default function SignatureButton({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
  disabled = false,
  demoState,
  className = '',
  icon,
  type = 'button',
  ...rest
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled || demoState || prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * MOTION.magnetic.strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * MOTION.magnetic.strength;
    const max = MOTION.magnetic.maxOffsetPx;
    setOffset({
      x: Math.max(-max, Math.min(max, dx)),
      y: Math.max(-max, Math.min(max, dy)),
    });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const variantClass =
    variant === 'primary'
      ? 'v2-btn-primary'
      : variant === 'secondary'
      ? 'v2-btn-secondary'
      : 'inline-flex items-center gap-2 text-sm font-semibold text-[#F4F0E8] hover:text-[#D4843E] transition-colors cursor-pointer disabled:opacity-40';

  const style =
    offset.x || offset.y
      ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
      : undefined;

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        <span>{children}</span>
        {icon && <span className="inline-flex shrink-0">{icon}</span>}
      </span>
    </>
  );

  const sharedProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style,
    'data-demo-state': demoState,
    className: `${variantClass} ${className}`,
    ...rest,
  };

  if (to && !disabled) {
    return (
      <Link to={to} {...sharedProps}>
        {content}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a href={href} {...sharedProps}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} {...sharedProps}>
      {content}
    </button>
  );
}
