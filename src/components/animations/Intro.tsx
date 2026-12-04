import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { EASE, prefersReducedMotion } from '../../utils/motion';
import { profile } from '../../data/profile';

/** Short cinematic intro (~3s) with a skip button. One GSAP timeline, reverted on unmount. */
export function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onDone();
  };

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const t = gsap.timeline({ onComplete: finish });
      tl.current = t;
      if (reduced) {
        t.to(el, { opacity: 0, duration: 0.3, delay: 0.7 });
        return;
      }
      t.fromTo('.intro__bar-fill', { scaleX: 0 }, { scaleX: 1, duration: 2.1, ease: 'power1.inOut' }, 0)
        .from('.intro__eyebrow', { opacity: 0, y: 8, duration: 0.6, ease: EASE.soft }, 0.1)
        .from('.intro__char', { yPercent: 115, duration: 0.8, ease: EASE.out, stagger: 0.035 }, 0.25)
        .from('.intro__headline', { opacity: 0, y: 10, duration: 0.7, ease: EASE.soft }, 1.1)
        .to('.intro__inner', { opacity: 0, y: -8, duration: 0.45, ease: EASE.softIn }, 2.5)
        .to(el, { opacity: 0, duration: 0.6, ease: 'power2.inOut' }, 2.65);
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const skip = () => {
    tl.current?.kill();
    const el = root.current;
    if (!el) return finish();
    gsap.to(el, { opacity: 0, duration: prefersReducedMotion() ? 0 : 0.35, ease: EASE.softIn, onComplete: finish });
  };

  return (
    <div ref={root} className="intro" role="dialog" aria-label="Introduction" aria-live="polite">
      <div className="intro__inner">
        <p className="intro__eyebrow">An interactive portfolio</p>
        <h1 className="intro__name" aria-label={profile.name.toUpperCase()}>
          {profile.name.toUpperCase().split(' ').map((word, w) => (
            <span className="intro__word" key={w} aria-hidden="true">
              {word.split('').map((c, i) => (
                <span className="intro__mask" key={i}>
                  <span className="intro__char">{c}</span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="intro__headline">{profile.title}</p>
        <div className="intro__bar" aria-hidden="true"><span className="intro__bar-fill" /></div>
      </div>
      <button type="button" className="btn btn--ghost btn--sm intro__skip" onClick={skip} autoFocus>
        Skip intro
      </button>
    </div>
  );
}
