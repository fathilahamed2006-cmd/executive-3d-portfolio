import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type LazyExoticComponent } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import type { PageId } from '../../types';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { PAGE_TITLES, hrefs } from '../../utils/routes';
import { DUR, EASE, dur } from '../../utils/motion';

const pages: Record<PageId, LazyExoticComponent<ComponentType>> = {
  about: lazy(() => import('../../pages/About/About')),
  skills: lazy(() => import('../../pages/Skills/Skills')),
  projects: lazy(() => import('../../pages/Projects/Projects')),
  achievements: lazy(() => import('../../pages/Achievements/Achievements')),
  contact: lazy(() => import('../../pages/Contact/Contact')),
  social: lazy(() => import('../../pages/Social/Social')),
};

const WIDE: PageId[] = ['skills', 'projects'];

/**
 * Owns the content panel's enter/exit. The panel fades and scales out, the page swaps, then it
 * fades back in while the camera is already travelling, so camera and content never fight.
 */
export function PanelHost({ page, flat }: { page: PageId | null; flat: boolean }) {
  const [shown, setShown] = useState<PageId | null>(page);
  const el = useRef<HTMLElement>(null);
  const exiting = useRef(false);

  useEffect(() => {
    if (page === shown) {
      if (exiting.current && el.current) {
        exiting.current = false;
        gsap.to(el.current, { opacity: 1, scale: 1, duration: dur(0.25), clearProps: 'opacity,transform' });
      }
      return;
    }
    if (el.current && shown) {
      exiting.current = true;
      const t = gsap.to(el.current, {
        opacity: 0, scale: 0.985, duration: dur(0.28), ease: EASE.softIn,
        onComplete: () => { exiting.current = false; setShown(page); },
      });
      return () => { t.kill(); };
    }
    setShown(page);
  }, [page, shown]);

  useLayoutEffect(() => {
    const node = el.current;
    if (!shown || !node) return;
    const t = gsap.fromTo(node, { opacity: 0, scale: 0.985, y: 12 }, {
      opacity: 1, scale: 1, y: 0, duration: dur(DUR.base), ease: EASE.out, delay: flat ? 0 : dur(0.45), clearProps: 'opacity,transform',
    });
    node.focus({ preventScroll: true });
    return () => { t.kill(); };
  }, [shown, flat]);

  if (!shown) return null;
  const Page = pages[shown];
  return (
    <section
      ref={el}
      tabIndex={-1}
      className={`panel ${WIDE.includes(shown) ? 'panel--wide' : ''}`}
      aria-label={PAGE_TITLES[shown]}
    >
      <a className="panel__close" href={hrefs.home} aria-label="Close and return to the office">
        <X size={18} aria-hidden="true" />
      </a>
      <ErrorBoundary
        key={shown}
        fallback={<div className="page"><h1 className="page__title">Something went wrong</h1><p>This section failed to load. Reload the page, or use the navigation to try another section.</p></div>}
      >
        <Suspense fallback={<p className="muted page" role="status">Loading…</p>}>
          <Page />
        </Suspense>
      </ErrorBoundary>
    </section>
  );
}
