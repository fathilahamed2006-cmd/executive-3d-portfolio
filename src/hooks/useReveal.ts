import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { EASE, prefersReducedMotion } from '../utils/motion';

/** Staggered reveal of every [data-reveal] child. One orchestrated entrance per page, cleaned up on unmount. */
export function useReveal<T extends HTMLElement>(delay = 0.55) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const items = el.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    const ctx = gsap.context(() => {
      gsap.from(items, { opacity: 0, y: 16, duration: 0.7, ease: EASE.out, stagger: 0.07, delay, clearProps: 'all' });
    }, el);
    return () => ctx.revert();
  }, [delay]);
  return ref;
}
