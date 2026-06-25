import type { Transition, Variants } from "framer-motion";

/** Triggers animations before elements enter the viewport */
export const scrollViewport = { once: true, margin: "80px" as const };

export const easeOut = [0.22, 1, 0.36, 1] as const;

export function staggerDelay(index: number, step = 0.03, max = 0.12): number {
  return Math.min(index * step, max);
}

export const scrollRevealTransition = (index = 0): Transition => ({
  duration: 0.35,
  delay: staggerDelay(index),
  ease: easeOut,
});

/** Opacity stays 1 so content is visible before JS hydrates / whileInView fires */
export const scrollRevealInitial = { opacity: 1, y: 16 };

export const scrollRevealAnimate = { opacity: 1, y: 0 };

export const headerVariants: Variants = {
  hidden: { opacity: 1, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay, ease: easeOut },
  }),
};

/** Use on above-the-fold motion wrappers to skip hidden initial state */
export const fadeInVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, staggerChildren: 0.08 },
  },
};

export const fadeInItemVariants: Variants = {
  hidden: { opacity: 1, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: easeOut },
  },
};
