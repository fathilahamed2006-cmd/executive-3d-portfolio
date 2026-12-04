import { useEffect, useLayoutEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import type { Vec3 } from '../../types';
import { DUR, EASE, prefersReducedMotion } from '../../utils/motion';

export interface CameraView {
  pos: Vec3;
  look: Vec3;
  /** Sideways shift (fraction of distance) so the subject sits beside the content panel. Landscape only. */
  offsetRatio?: number;
}

interface Props {
  view: CameraView;
  /** Pose the camera starts from, for the cinematic first approach. */
  from?: CameraView;
  /** Hold the camera at `from` until true (e.g. while the intro plays). */
  enabled?: boolean;
  parallax?: boolean;
}

/** Fit a view to the viewport: pull back on narrow screens and apply the panel offset on wide ones. */
function fit(v: CameraView, aspect: number) {
  const [px, py, pz] = v.pos;
  const [lx, ly, lz] = v.look;
  const maxPullback = aspect < 0.75 ? 2.2 : 3;
  const k = aspect < 1.6 ? Math.min(maxPullback, 1.6 / Math.max(aspect, 0.4)) : 1;
  let x = lx + (px - lx) * k, y = ly + (py - ly) * k, z = lz + (pz - lz) * k;
  let tx = lx;
  if (aspect > 1.3 && v.offsetRatio) {
    const d = Math.hypot(px - lx, py - ly, pz - lz) * k;
    const shift = d * v.offsetRatio;
    x += shift;
    tx += shift;
  }
  return { px: x, py: y, pz: z, lx: tx, ly, lz };
}

/**
 * The ONLY component that moves the camera. A single GSAP tween drives a plain state object,
 * and useFrame applies it, so there are no competing controllers and no jitter.
 * With frameloop="demand" each tween tick calls invalidate().
 */
export function CameraRig({ view, from, enabled = true, parallax = true }: Props) {
  const { camera, invalidate, size, gl } = useThree();
  const state = useRef({ px: 0, py: 0, pz: 0, lx: 0, ly: 0, lz: 0, ox: 0, oy: 0 });
  const lastView = useRef<CameraView | null>(null);
  const firstFlight = useRef(true);
  const aspect = size.width / size.height;

  useLayoutEffect(() => {
    Object.assign(state.current, fit(from ?? view, aspect));
    invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const target = fit(view, aspect);
    const viewChanged = lastView.current !== view;
    lastView.current = view;
    const reduced = prefersReducedMotion();
    if (!viewChanged || reduced) {
      Object.assign(state.current, target);
      firstFlight.current = false;
      invalidate();
      return;
    }
    const duration = firstFlight.current ? DUR.cameraFirst : DUR.camera;
    firstFlight.current = false;
    const tween = gsap.to(state.current, { ...target, duration, ease: EASE.inOut, onUpdate: invalidate });
    return () => { tween.kill(); };
  }, [view, enabled, aspect, invalidate]);

  useEffect(() => {
    if (!parallax || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    const el = gl.domElement;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      gsap.to(state.current, { ox: nx * 0.16, oy: -ny * 0.07, duration: 1.4, ease: EASE.soft, overwrite: 'auto', onUpdate: invalidate });
    };
    el.addEventListener('pointermove', onMove);
    return () => {
      el.removeEventListener('pointermove', onMove);
      gsap.killTweensOf(state.current, 'ox,oy');
    };
  }, [parallax, gl, invalidate]);

  useFrame(() => {
    const s = state.current;
    camera.position.set(s.px + s.ox, s.py + s.oy, s.pz);
    camera.lookAt(s.lx + s.ox * 0.3, s.ly, s.lz);
  });

  return null;
}
