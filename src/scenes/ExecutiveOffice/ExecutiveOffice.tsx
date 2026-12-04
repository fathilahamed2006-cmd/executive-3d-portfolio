import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import type { OfficeView, PageId } from '../../types';
import { CameraRig } from '../shared/CameraRig';
import { ArtPiece, AwardCase, Bookshelf, LinkedInPanel, Plant } from './Decor';
import { DeskAccessories, Desk, DigitalClock, DualMonitors, ExecutiveChair, Laptop, Peripherals, Phone } from './Furniture';
import { HotspotContext } from './Hotspot';
import { MaterialsContext, useCreateMaterials } from './materials';
import { PendantLights, RoomShell } from './RoomShell';
import { OFFICE_START, VIEWS } from './views';

interface Props {
  view: OfficeView;
  ready: boolean;
  low: boolean;
  onSelect: (id: PageId) => void;
  onFail: () => void;
}

function Scene({ view, ready, low }: Pick<Props, 'view' | 'ready' | 'low'>) {
  const mats = useCreateMaterials();
  return (
    <MaterialsContext.Provider value={mats}>
      <color attach="background" args={['#08090b']} />
      <fog attach="fog" args={['#08090b', 30, 70]} />
      <CameraRig view={VIEWS[view]} from={OFFICE_START} enabled={ready} parallax={!low} />
      <RoomShell low={low} />
      <PendantLights low={low} />
      <Desk />
      <DualMonitors />
      <Laptop />
      <Peripherals />
      <Phone />
      <DigitalClock />
      <DeskAccessories />
      <ExecutiveChair />
      <Bookshelf low={low} />
      <AwardCase />
      <LinkedInPanel />
      <ArtPiece position={[-3.2, 2.1, -2.88]} seed={1} />
      <ArtPiece position={[3.2, 2.1, -2.88]} seed={4} />
      <Plant position={[-3.3, 0, -2.2]} scale={1.15} low={low} />
      <Plant position={[3.05, 0, -2.3]} scale={0.95} low={low} />
      {!low && <Plant position={[-5.3, 0, 1.0]} scale={1.3} low={low} />}
    </MaterialsContext.Provider>
  );
}

export default function ExecutiveOffice({ view, ready, low, onSelect, onFail }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const contextLost = useRef<((event: Event) => void) | null>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => () => {
    if (canvas.current && contextLost.current) canvas.current.removeEventListener('webglcontextlost', contextLost.current);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (!tip.current) return;
      const maxX = Math.max(8, r.width - tip.current.offsetWidth - 8);
      const maxY = Math.max(8, r.height - tip.current.offsetHeight - 8);
      const x = Math.min(maxX, Math.max(8, e.clientX - r.left + 16));
      const y = Math.min(maxY, Math.max(8, e.clientY - r.top + 18));
      tip.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const resetTip = () => {
      setLabel(null);
      if (tip.current) tip.current.style.transform = 'translate3d(0, 0, 0)';
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', resetTip);
    window.addEventListener('resize', resetTip);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', resetTip);
      window.removeEventListener('resize', resetTip);
    };
  }, []);

  const api = useMemo(() => ({ onHover: setLabel, onSelect }), [onSelect]);

  return (
    <div ref={wrap} className="office" role="group" aria-label="Interactive 3D executive office. The navigation menu offers the same content.">
      <Canvas
        frameloop="demand"
        shadows={!low}
        dpr={low ? [1, 1.5] : [1, 2]}
        camera={{ fov: 42, near: 0.1, far: 120, position: OFFICE_START.pos }}
        gl={{ antialias: !low, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          canvas.current = gl.domElement;
          contextLost.current = (event) => {
            event.preventDefault();
            if (gl.domElement.isConnected) onFail();
          };
          gl.domElement.addEventListener('webglcontextlost', contextLost.current);
        }}
      >
        <HotspotContext.Provider value={api}>
          <Scene view={view} ready={ready} low={low} />
        </HotspotContext.Provider>
      </Canvas>
      <div ref={tip} className={`tooltip ${label ? 'tooltip--on' : ''}`} aria-hidden="true">{label}</div>
    </div>
  );
}
