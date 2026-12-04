/** Shared motion language: one set of durations and eases used across the whole app. */
export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Returns 0 when the visitor prefers reduced motion, so tweens resolve instantly. */
export const dur = (seconds: number): number => (prefersReducedMotion() ? 0 : seconds);

export const EASE = {
  out: 'power3.out',
  inOut: 'power3.inOut',
  soft: 'power2.out',
  softIn: 'power2.in',
  expo: 'expo.out',
} as const;

export const DUR = { fast: 0.25, base: 0.6, slow: 1.2, camera: 1.7, cameraFirst: 2.6 } as const;
