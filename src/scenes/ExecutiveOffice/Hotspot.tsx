import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Edges } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import type { MeshBasicMaterial } from 'three';
import type { PageId, Vec3 } from '../../types';
import { DUR, EASE, prefersReducedMotion } from '../../utils/motion';

interface HotspotApi {
  onHover: (label: string | null) => void;
  onSelect: (id: PageId) => void;
}
export const HotspotContext = createContext<HotspotApi>({ onHover: () => {}, onSelect: () => {} });

interface Props {
  id: PageId;
  label: string;
  size: Vec3;
  center: Vec3;
  children: ReactNode;
}

/** Wraps an interactive object: hover glow + outline, tooltip, pointer cursor and click-to-navigate. */
export function Hotspot({ id, label, size, center, children }: Props) {
  const { onHover, onSelect } = useContext(HotspotContext);
  const { gl, invalidate } = useThree();
  const [hovered, setHovered] = useState(false);
  const mat = useRef<MeshBasicMaterial>(null);

  useEffect(() => {
    const m = mat.current;
    if (!m) return;
    const t = gsap.to(m, { opacity: hovered ? 0.1 : 0, duration: prefersReducedMotion() ? 0 : DUR.fast, ease: EASE.soft, onUpdate: invalidate });
    return () => { t.kill(); };
  }, [hovered, invalidate]);

  useEffect(() => () => { gl.domElement.style.cursor = ''; }, [gl]);

  const set = (v: boolean) => {
    setHovered(v);
    onHover(v ? label : null);
    gl.domElement.style.cursor = v ? 'pointer' : '';
  };

  return (
    <group
      onPointerOver={(e) => { e.stopPropagation(); set(true); }}
      onPointerOut={() => set(false)}
      onClick={(e) => { e.stopPropagation(); set(false); onSelect(id); }}
    >
      {children}
      <mesh position={center}>
        <boxGeometry args={size} />
        <meshBasicMaterial ref={mat} color="#C6A56B" transparent opacity={0} depthWrite={false} />
        {hovered && <Edges color="#C6A56B" />}
      </mesh>
    </group>
  );
}
