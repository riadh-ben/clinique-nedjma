/**
 * Clinique Nedjma — Modular Animation Presets & Orchestration Engine
 * Built for Motion for React (Framer Motion)
 * Designed for progressive enhancement & accessible motion design.
 */

import { type Variants, type Transition } from 'motion/react';

// Cubic bezier easings inspired by architectural transitions
export const EASINGS = {
  architectural: [0.16, 1, 0.3, 1] as const,
  celestialOrbit: [0.22, 1, 0.36, 1] as const,
  gentleFade: [0.25, 0.1, 0.25, 1] as const,
  sharpSnap: [0.4, 0, 0.2, 1] as const,
};

// Transition Presets
export const TRANSITIONS = {
  smooth: {
    duration: 0.6,
    ease: EASINGS.architectural,
  } satisfies Transition,
  slowReveal: {
    duration: 1.0,
    ease: EASINGS.celestialOrbit,
  } satisfies Transition,
  staggerFast: {
    staggerChildren: 0.08,
    delayChildren: 0.1,
  } satisfies Transition,
  staggerMedium: {
    staggerChildren: 0.15,
    delayChildren: 0.2,
  } satisfies Transition,
};

// Editorial Typography Entrance Variants
export const typographyEntranceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITIONS.smooth,
  },
};

// Stagger Container Variants
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: TRANSITIONS.staggerMedium,
  },
};

// Celestial Star & Orbit Variants (Prepared for motion phase)
export const celestialStarVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.7,
  },
  visible: (customIndex: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: 0.2 + customIndex * 0.12,
      ease: EASINGS.celestialOrbit,
    },
  }),
  hover: {
    scale: 1.15,
    filter: 'drop-shadow(0 0 12px rgba(251, 185, 0, 0.7))',
    transition: { duration: 0.3 },
  },
};

// Crescent Structural Reveal Variants
export const crescentBoundaryVariants: Variants = {
  hidden: {
    opacity: 0,
    scaleX: 0.95,
    originX: 0,
  },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: {
      duration: 1.2,
      ease: EASINGS.architectural,
    },
  },
};

// Image Reveal Variants
export const imageRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.4,
      ease: EASINGS.celestialOrbit,
    },
  },
};

// Scroll-Triggered Section Variants
export const sectionRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASINGS.architectural,
    },
  },
};
