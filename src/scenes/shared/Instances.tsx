import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Color, Object3D, type InstancedMesh, type Material } from 'three';
import type { Vec3 } from '../../types';

export interface InstanceDatum {
  p: Vec3;
  s: Vec3;
  c: string;
  r?: Vec3;
}

/** One draw call for many repeated meshes (books, keys, leaves, desk pods). Geometry goes in as children. */
export function Instances({ data, material, children, shadows = true }: {
  data: InstanceDatum[];
  material: Material;
  children: ReactNode;
  shadows?: boolean;
}) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new Object3D();
    const color = new Color();
    data.forEach((d, i) => {
      dummy.position.set(...d.p);
      dummy.rotation.set(...(d.r ?? [0, 0, 0]));
      dummy.scale.set(...d.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.set(d.c));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [data]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, data.length]} material={material} castShadow={shadows} receiveShadow={shadows} frustumCulled={false}>
      {children}
    </instancedMesh>
  );
}

/** Deterministic pseudo-random numbers so scenes look identical on every load. */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
