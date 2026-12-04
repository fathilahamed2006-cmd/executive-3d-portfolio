import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Intro } from './components/animations/Intro';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { HomeOverlay } from './components/navigation/HomeOverlay';
import { NavBar } from './components/navigation/NavBar';
import { PanelHost } from './components/navigation/PanelHost';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useRoute } from './hooks/useRoute';
import { RoomsView } from './scenes/ProjectRooms/RoomsView';
import type { OfficeView, PageId } from './types';
import { dur } from './utils/motion';
import { PAGE_TITLES, hrefs, navigate } from './utils/routes';
import { readStore, writeStore } from './utils/storage';
import { detectWebGL } from './utils/webgl';

const ExecutiveOffice = lazy(() => import('./scenes/ExecutiveOffice/ExecutiveOffice'));
type SceneKind = 'office' | 'rooms';

export default function App() {
  const route = useRoute();
  const [introDone, setIntroDone] = useState(false);
  const [pref3D, setPref3D] = useState(() => readStore('local', 'fa-3d') !== 'off');
  const [sceneFailed, setSceneFailed] = useState(false);
  const webgl = useMemo(detectWebGL, []);
  const low = useMediaQuery('(max-width: 900px), (pointer: coarse)');

  const can3D = webgl && !sceneFailed;
  const use3D = can3D && pref3D;

  // Office <-> project rooms swap behind a short curtain fade.
  const target: SceneKind = route.name === 'explore' ? 'rooms' : 'office';
  const [scene, setScene] = useState<SceneKind>(target);
  const sceneRef = useRef<SceneKind>(target);
  const curtain = useRef<HTMLDivElement>(null);
  const modeCurtain = useRef<HTMLDivElement>(null);
  const modeTimeline = useRef<gsap.core.Timeline | null>(null);
  const modeSwitching = useRef(false);
  useEffect(() => {
    const el = curtain.current;
    if (target === sceneRef.current) return;
    if (!el) { sceneRef.current = target; setScene(target); return; }
    const tl = gsap.timeline();
    tl.to(el, { opacity: 1, duration: dur(0.45), ease: 'power2.inOut', onComplete: () => { sceneRef.current = target; setScene(target); } })
      .to(el, { opacity: 0, duration: dur(0.8), ease: 'power2.out' }, '+=0.1');
    return () => { tl.kill(); gsap.set(el, { opacity: 0 }); };
  }, [target]);

  // The camera keeps its last office view while the curtain covers the swap to the rooms.
  const lastOffice = useRef<OfficeView>('overview');
  if (route.name !== 'explore') lastOffice.current = route.name === 'home' ? 'overview' : route.name;

  const page: PageId | null = route.name === 'home' || route.name === 'explore' ? null : route.name;

  useEffect(() => {
    document.title = route.name === 'home'
      ? 'Fathil Ahamed — Full Stack Developer | UI/UX Designer'
      : route.name === 'explore' ? 'Project rooms — Fathil Ahamed' : `${PAGE_TITLES[route.name]} — Fathil Ahamed`;
  }, [route]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || route.name === 'home') return;
      navigate(route.name === 'explore' ? hrefs.page('projects') : hrefs.home);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [route]);

  useEffect(() => () => { modeTimeline.current?.kill(); }, []);

  const toggle3D = () => {
    if (!can3D || modeSwitching.current) return;
    const curtainEl = modeCurtain.current;
    if (!curtainEl) return;

    modeSwitching.current = true;
    modeTimeline.current?.kill();
    modeTimeline.current = gsap.timeline({
      onComplete: () => {
        modeSwitching.current = false;
        modeTimeline.current = null;
      },
    })
      .to(curtainEl, { opacity: 1, duration: dur(0.22), ease: 'power2.inOut' })
      .add(() => {
        const next = !pref3D;
        setPref3D(next);
        writeStore('local', 'fa-3d', next ? 'on' : 'off');
      })
      .to(curtainEl, { opacity: 0, duration: dur(0.5), ease: 'power2.out' });
  };
  const onIntroDone = () => setIntroDone(true);

  return (
    <div className={`app ${use3D ? '' : 'app--flat'}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      {!introDone && <Intro onDone={onIntroDone} />}
      <NavBar route={route} use3D={use3D} can3D={can3D} onToggle3D={toggle3D} />

      <main id="main" className="stage">
        {scene === 'office' && (
          <>
            {use3D && (
              <ErrorBoundary onError={() => setSceneFailed(true)}>
                <Suspense fallback={<div className="loader" role="status">Loading the office…</div>}>
                  <ExecutiveOffice
                    view={lastOffice.current}
                    ready={introDone}
                    low={low}
                    onSelect={(id) => navigate(hrefs.page(id))}
                    onFail={() => setSceneFailed(true)}
                  />
                </Suspense>
              </ErrorBoundary>
            )}
            {introDone && route.name === 'home' && (
              <HomeOverlay use3D={use3D} canEnable3D={can3D} onEnable3D={toggle3D} />
            )}
            <PanelHost page={page} flat={!use3D} />
          </>
        )}
        {scene === 'rooms' && route.name === 'explore' && (
          <ErrorBoundary
            onError={() => setSceneFailed(true)}
            fallback={<RoomsView projectId={route.projectId} use3D={false} low={low} onFail={() => setSceneFailed(true)} />}
          >
            <RoomsView projectId={route.projectId} use3D={use3D} low={low} onFail={() => setSceneFailed(true)} />
          </ErrorBoundary>
        )}
      </main>

      <div ref={curtain} className="curtain" aria-hidden="true" />
      <div ref={modeCurtain} className="mode-curtain" aria-hidden="true" />
    </div>
  );
}
