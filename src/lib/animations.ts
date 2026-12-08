import type { Transition, Variants } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const EDITORIAL_TRANSITION: Transition = {
  duration: 0.85,
  ease: EDITORIAL_EASE,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.16,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EDITORIAL_EASE,
    },
  },
};

export const lineRevealVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: EDITORIAL_EASE,
    },
  },
};

export const imageRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.05,
      ease: EDITORIAL_EASE,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

export const fastStaggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};
