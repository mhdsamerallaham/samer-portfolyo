/**
 * samer.life v2 — Single Source of Truth for Motion Tokens
 * Grounded in Emil Kowalski's invisible-detail principles & design-motion-principles.
 */

export const MOTION = {
  duration: {
    instant: 0.12,   // active:scale(0.97) tactile press, focus ring
    micro: 0.18,     // hover state, icon nudge, badge shift
    ui: 0.28,        // drawer, language switch, tab transition
    reveal: 0.56,    // typographic line / card entrance
    scene: 0.9,      // 3D camera / ambient brand color interpolation
  },
  ease: {
    // GSAP easing identifiers
    outExpo: 'power4.out',
    outQuart: 'power3.out',
    inOutCubic: 'power2.inOut',
    springSnappy: 'back.out(1.4)',
    // CSS cubic-bezier equivalents
    css: {
      outExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      outQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
      inOutCubic: 'cubic-bezier(0.65, 0, 0.35, 1)',
      springSnappy: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    },
  },
  stagger: {
    chars: 0.018,
    words: 0.045,
    cards: 0.07,
  },
  magnetic: {
    maxOffsetPx: 6,  // Emil Kowalski restraint: tactile, never floaty
    strength: 0.22,
  },
  parallax: {
    heroDepthStrength: 0.028, // GLSL UV displacement magnitude
    heroTiltMaxRad: 0.055,    // Subtle ±3.1deg look-at response
    damping: 0.08,
  },
};

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function getRtlSign(isRtl) {
  return isRtl ? -1 : 1;
}
