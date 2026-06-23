// ─────────────────────────────────────────────────────────────────────────────
// PVGC — Animation System
// Framer Motion variants + GSAP helpers + easing constants
// ─────────────────────────────────────────────────────────────────────────────

import { type Variants } from 'framer-motion'

// ─── Easing Constants ──────────────────────────────────────────────────────────

export const ease = {
  smooth:    [0.4, 0, 0.2, 1]    as [number, number, number, number],
  cinematic: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  premium:   [0.16, 1, 0.3, 1]   as [number, number, number, number],
  spring:    [0.34, 1.56, 0.64, 1] as [number, number, number, number],
  expoOut:   [0.16, 1, 0.3, 1]   as [number, number, number, number],
  expoIn:    [0.7, 0, 0.84, 0]   as [number, number, number, number],
  soft:      [0.43, 0.13, 0.23, 0.96] as [number, number, number, number],
} as const

// ─── Duration Constants ────────────────────────────────────────────────────────

export const duration = {
  instant:  0.1,
  fast:     0.2,
  normal:   0.4,
  slow:     0.6,
  cinematic:0.8,
  epic:     1.2,
} as const

// ─── Stagger Helpers ──────────────────────────────────────────────────────────

export const stagger = {
  xs:  0.04,
  sm:  0.06,
  md:  0.08,
  lg:  0.12,
  xl:  0.16,
  '2xl': 0.20,
} as const

// ─── Core Variants ────────────────────────────────────────────────────────────

/** Fade in only */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

/** Fade up (standard reveal) */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

/** Fade up — subtle (smaller offset, faster) */
export const fadeUpSubtle: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.premium },
  },
}

/** Fade down */
export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

/** Fade left */
export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

/** Fade right */
export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

/** Scale in */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.slow, ease: ease.premium },
  },
}

/** Scale in — card style (slightly more pronounced) */
export const scaleInCard: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

/** Clip reveal from bottom (for text lines) */
export const clipReveal: Variants = {
  hidden: { y: '105%' },
  visible: {
    y: 0,
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

/** Blur in */
export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

/** Line grow (horizontal line reveal) */
export const lineGrow: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: duration.cinematic, ease: ease.premium },
  },
}

// ─── Container Variants (stagger children) ────────────────────────────────────

/** Stagger container — default */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger.md,
      delayChildren: 0.1,
    },
  },
}

/** Stagger container — fast */
export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger.sm,
      delayChildren: 0.05,
    },
  },
}

/** Stagger container — slow (cinematic) */
export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger.xl,
      delayChildren: 0.2,
    },
  },
}

// ─── Hero-specific variants ────────────────────────────────────────────────────

export const heroContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

export const heroTitle: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.0,
      ease: ease.premium,
    },
  },
}

export const heroSubtitle: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: ease.premium,
    },
  },
}

// ─── Navbar variants ──────────────────────────────────────────────────────────

export const navbarReveal: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: ease.premium, delay: 0.1 },
  },
}

// ─── Card hover variants ──────────────────────────────────────────────────────

export const cardHover = {
  initial: { y: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.06)' },
  hover: {
    y: -4,
    boxShadow: '0 16px 40px rgba(0,0,0,0.10)',
    transition: { duration: 0.3, ease: ease.premium },
  },
}

export const cardHoverSage = {
  initial: { y: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.06)' },
  hover: {
    y: -4,
    boxShadow: '0 16px 40px rgba(168,183,157,0.20)',
    transition: { duration: 0.3, ease: ease.premium },
  },
}

// ─── Page transition ─────────────────────────────────────────────────────────

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: ease.premium },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.3, ease: ease.expoIn },
  },
}

// ─── Scroll progress utility ──────────────────────────────────────────────────

/** Get viewport reveal props — use with useInView from framer-motion */
export const viewportProps = {
  once: true,
  margin: '-80px 0px',
} as const

export const viewportPropsLazy = {
  once: true,
  margin: '-40px 0px',
} as const

// ─── GSAP Defaults ────────────────────────────────────────────────────────────

export const gsapDefaults = {
  ease: 'power3.out',
  duration: 0.8,
}

export const gsapFastDefaults = {
  ease: 'power2.out',
  duration: 0.4,
}
