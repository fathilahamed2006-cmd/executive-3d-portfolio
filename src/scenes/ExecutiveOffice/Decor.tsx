import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { LatheGeometry, Vector2 } from 'three';
import { Instances, seeded, type InstanceDatum } from '../shared/Instances';
import { Hotspot } from './Hotspot';
import { useMats } from './materials';
import { drawArt, drawLinkedIn, useCanvasTexture } from './textures';

const BOOK_COLORS = ['#5b3a29', '#2f3b4a', '#6b4e37', '#3c4a3f', '#8a7650', '#2a2b30', '#4a2f3a', '#c9c3b6'];

export function Bookshelf({ low }: { low: boolean }) {
  const m = useMats();
  const boards = [0.06, 0.62, 1.18, 1.74, 2.3, 2.58];
  const books = useMemo<InstanceDatum[]>(() => {
    const rnd = seeded(7);
    const out: InstanceDatum[] = [];
    for (let row = 0; row < 5; row++) {
      let x = -0.82;
      while (x < 0.8) {
        const w = 0.04 + rnd() * 0.05;
        const h = 0.28 + rnd() * 0.14;
        if (rnd() < 0.08) { x += 0.12; continue; }
        out.push({ p: [x + w / 2, boards[row] + 0.02 + h / 2, 0.01], s: [w, h, 0.26 + rnd() * 0.05], c: BOOK_COLORS[Math.floor(rnd() * BOOK_COLORS.length)] });
        x += w + 0.004;
      }
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <Hotspot id="skills" label="Skills" size={[1.95, 2.7, 0.5]} center={[-4.6, 1.35, -2.72]}>
      <group position={[-4.6, 0, -2.75]}>
        <mesh position={[0, 1.3, -0.18]} material={m.walnut} receiveShadow>
          <boxGeometry args={[1.8, 2.6, 0.03]} />
        </mesh>
        {[-0.89, 0.89].map((x) => (
          <mesh key={x} position={[x, 1.3, 0]} material={m.walnut} castShadow>
            <boxGeometry args={[0.04, 2.6, 0.4]} />
          </mesh>
        ))}
        {boards.map((y) => (
          <mesh key={y} position={[0, y, 0]} material={m.walnut} castShadow receiveShadow>
            <boxGeometry args={[1.8, 0.04, 0.4]} />
          </mesh>
        ))}
        <Instances data={books} material={m.book} shadows={!low}>
          <boxGeometry args={[1, 1, 1]} />
        </Instances>
      </group>
    </Hotspot>
  );
}

export function Plant({ position, scale = 1, low }: { position: [number, number, number]; scale?: number; low: boolean }) {
  const m = useMats();
  const leaves = useMemo<InstanceDatum[]>(() => {
    const rnd = seeded(position[0] * 13 + 5);
    const n = low ? 14 : 26;
    return Array.from({ length: n }, (_, i) => {
      const a = rnd() * Math.PI * 2;
      const r = 0.05 + rnd() * 0.3;
      const y = 0.55 + (i / n) * 0.75;
      return {
        p: [Math.cos(a) * r * (1.2 - y * 0.4), y, Math.sin(a) * r * (1.2 - y * 0.4)],
        s: [0.16, 0.05, 0.09],
        r: [rnd() * 0.8, a, rnd() * 0.6 - 0.3],
        c: ['#2f5d3a', '#3d7048', '#26492f', '#4a7d52'][i % 4],
      } as InstanceDatum;
    });
  }, [position, low]);
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.2, 0]} material={m.pot} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.15, 0.4, 24]} />
      </mesh>
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.02, 0.85, 8]} />
        <meshStandardMaterial color="#35503a" roughness={0.8} />
      </mesh>
      <Instances data={leaves} material={m.leaf} shadows={!low}>
        <sphereGeometry args={[1, 10, 8]} />
      </Instances>
    </group>
  );
}

export function AwardCase() {
  const m = useMats();
  const cup = useMemo(() => {
    const pts = [[0, 0], [0.09, 0], [0.09, 0.02], [0.03, 0.05], [0.025, 0.2], [0.07, 0.24], [0.11, 0.33], [0.1, 0.4], [0.06, 0.38], [0.0, 0.34]].map(([x, y]) => new Vector2(x, y));
    return new LatheGeometry(pts, 28);
  }, []);
  return (
    <Hotspot id="achievements" label="Achievements" size={[1.1, 1.55, 0.6]} center={[4.6, 0.78, -2.6]}>
      <group position={[4.6, 0, -2.6]}>
        <mesh position={[0, 0.4, 0]} material={m.walnut} castShadow receiveShadow>
          <boxGeometry args={[1.0, 0.8, 0.5]} />
        </mesh>
        <mesh position={[0, 0.81, 0]} material={m.gold}>
          <boxGeometry args={[1.02, 0.02, 0.52]} />
        </mesh>
        <mesh position={[0, 1.22, 0]} material={m.glass}>
          <boxGeometry args={[0.96, 0.8, 0.46]} />
        </mesh>
        <mesh geometry={cup} position={[0, 0.9, 0]} material={m.gold} castShadow />
        <mesh position={[0, 0.84, 0]} material={m.metal}>
          <boxGeometry args={[0.22, 0.05, 0.22]} />
        </mesh>
        <mesh position={[0, 0.18, 0.255]} material={m.gold}>
          <boxGeometry args={[0.5, 0.1, 0.008]} />
        </mesh>
      </group>
    </Hotspot>
  );
}

export function LinkedInPanel() {
  const m = useMats();
  const tex = useCanvasTexture(640, 380, drawLinkedIn);
  return (
    <Hotspot id="social" label="Professional profiles" size={[1.6, 1.0, 0.2]} center={[4.6, 2.3, -2.9]}>
      <group position={[4.6, 2.3, -2.95]}>
        <RoundedBox args={[1.5, 0.9, 0.05]} radius={0.02} smoothness={2} material={m.plastic} castShadow />
        <mesh position={[0, 0, 0.026]}>
          <planeGeometry args={[1.42, 0.84]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
    </Hotspot>
  );
}

export function ArtPiece({ position, seed, size = [0.7, 1.0] }: { position: [number, number, number]; seed: number; size?: [number, number] }) {
  const m = useMats();
  const tex = useCanvasTexture(320, 460, drawArt(seed));
  return (
    <group position={position}>
      <mesh material={m.gold} castShadow>
        <boxGeometry args={[size[0] + 0.06, size[1] + 0.06, 0.03]} />
      </mesh>
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={size} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}
