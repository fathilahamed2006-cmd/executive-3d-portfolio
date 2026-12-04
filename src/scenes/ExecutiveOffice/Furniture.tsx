import { useEffect, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import type { CanvasTexture } from 'three';
import type { Vec3 } from '../../types';
import { Instances, type InstanceDatum } from '../shared/Instances';
import { Hotspot } from './Hotspot';
import { useMats } from './materials';
import { drawAbout, drawClock, drawCode, drawPhone, drawProjects, makeTexture, useCanvasTexture } from './textures';

const DESK_Y = 0.785;

function Screen({ w, h, tex, position, rotation }: { w: number; h: number; tex: CanvasTexture; position: Vec3; rotation?: Vec3 }) {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

export function Desk() {
  const m = useMats();
  return (
    <group position={[0, 0, -1.2]}>
      <RoundedBox args={[3, 0.07, 1.2]} radius={0.015} smoothness={3} position={[0, 0.75, 0]} material={m.walnut} castShadow receiveShadow />
      {[-1.4, 1.4].map((x) => (
        <mesh key={x} position={[x, 0.37, 0]} material={m.metal} castShadow>
          <boxGeometry args={[0.06, 0.72, 1.0]} />
        </mesh>
      ))}
      <mesh position={[0, 0.5, -0.5]} material={m.walnut} castShadow>
        <boxGeometry args={[2.8, 0.5, 0.03]} />
      </mesh>
    </group>
  );
}

function Monitor({ x, rot, tex }: { x: number; rot: number; tex: CanvasTexture }) {
  const m = useMats();
  return (
    <group position={[x, DESK_Y, -1.55]} rotation={[0, rot, 0]}>
      <mesh position={[0, 0.01, 0.02]} material={m.metal} castShadow>
        <cylinderGeometry args={[0.15, 0.17, 0.02, 32]} />
      </mesh>
      <mesh position={[0, 0.19, 0]} material={m.metal} castShadow>
        <boxGeometry args={[0.05, 0.36, 0.03]} />
      </mesh>
      <group position={[0, 0.55, 0.03]}>
        <RoundedBox args={[0.98, 0.58, 0.035]} radius={0.01} smoothness={2} material={m.plastic} castShadow />
        <Screen w={0.93} h={0.53} tex={tex} position={[0, 0, 0.019]} />
      </group>
    </group>
  );
}

export function DualMonitors() {
  const code = useCanvasTexture(512, 300, drawCode);
  const projects = useCanvasTexture(512, 300, drawProjects);
  return (
    <Hotspot id="projects" label="Projects" size={[2.1, 0.78, 0.4]} center={[0, 1.34, -1.5]}>
      <Monitor x={-0.58} rot={0.12} tex={code} />
      <Monitor x={0.58} rot={-0.12} tex={projects} />
    </Hotspot>
  );
}

export function Laptop() {
  const m = useMats();
  const tex = useCanvasTexture(512, 320, drawAbout);
  return (
    <Hotspot id="about" label="About me" size={[0.5, 0.36, 0.42]} center={[-0.55, DESK_Y + 0.17, -0.95]}>
      <group position={[-0.55, DESK_Y, -0.95]} rotation={[0, 0.25, 0]}>
        <RoundedBox args={[0.36, 0.016, 0.25]} radius={0.005} smoothness={2} position={[0, 0.008, 0]} material={m.silver} castShadow />
        <group position={[0, 0.016, -0.125]} rotation={[-0.22, 0, 0]}>
          <mesh position={[0, 0.12, 0]} material={m.silver} castShadow>
            <boxGeometry args={[0.36, 0.24, 0.01]} />
          </mesh>
          <Screen w={0.33} h={0.21} tex={tex} position={[0, 0.12, 0.0056]} />
        </group>
      </group>
    </Hotspot>
  );
}

export function Peripherals() {
  const m = useMats();
  const keys = useMemo<InstanceDatum[]>(() => {
    const out: InstanceDatum[] = [];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) out.push({ p: [-0.19 + c * 0.0316, 0.012, -0.05 + r * 0.025], s: [0.026, 0.008, 0.021], c: '#2b2c31' });
    return out;
  }, []);
  return (
    <>
      <group position={[0.35, DESK_Y, -0.82]}>
        <mesh position={[0, 0.007, 0]} material={m.plastic} castShadow>
          <boxGeometry args={[0.44, 0.014, 0.15]} />
        </mesh>
        <Instances data={keys} material={m.book} shadows={false}>
          <boxGeometry args={[1, 1, 1]} />
        </Instances>
      </group>
      <mesh position={[0.92, DESK_Y + 0.012, -0.8]} scale={[0.045, 0.022, 0.07]} material={m.plastic} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
      </mesh>
    </>
  );
}

export function Phone() {
  const m = useMats();
  const tex = useCanvasTexture(256, 512, drawPhone);
  return (
    <Hotspot id="contact" label="Contact" size={[0.16, 0.08, 0.24]} center={[1.12, DESK_Y + 0.03, -1.0]}>
      <group position={[1.12, DESK_Y + 0.005, -1.0]} rotation={[0, -0.35, 0]}>
        <RoundedBox args={[0.08, 0.01, 0.16]} radius={0.008} smoothness={2} material={m.plastic} castShadow />
        <Screen w={0.07} h={0.15} tex={tex} position={[0, 0.0055, 0]} rotation={[-Math.PI / 2, 0, 0]} />
      </group>
    </Hotspot>
  );
}

export function DigitalClock() {
  const m = useMats();
  const { invalidate } = useThree();
  const tex = useMemo(() => makeTexture(256, 80, drawClock(new Date())), []);
  useEffect(() => {
    const id = window.setInterval(() => {
      const ctx = (tex.image as HTMLCanvasElement).getContext('2d');
      if (ctx) drawClock(new Date())(ctx, 256, 80);
      tex.needsUpdate = true;
      invalidate();
    }, 30000);
    return () => { window.clearInterval(id); tex.dispose(); };
  }, [tex, invalidate]);
  return (
    <group position={[-1.2, DESK_Y + 0.035, -1.55]} rotation={[-0.15, 0.1, 0]}>
      <mesh material={m.plastic} castShadow>
        <boxGeometry args={[0.22, 0.07, 0.06]} />
      </mesh>
      <Screen w={0.2} h={0.0625} tex={tex} position={[0, 0, 0.031]} />
    </group>
  );
}

export function DeskAccessories() {
  const m = useMats();
  return (
    <group>
      {/* pen cup */}
      <group position={[-1.32, DESK_Y, -1.1]}>
        <mesh position={[0, 0.05, 0]} material={m.metal} castShadow>
          <cylinderGeometry args={[0.04, 0.036, 0.1, 20]} />
        </mesh>
        {[-0.01, 0.012, 0.0].map((x, i) => (
          <mesh key={i} position={[x, 0.13, i * 0.008 - 0.008]} rotation={[0.08 * (i - 1), 0, 0.12 * (i - 1)]} material={i === 1 ? m.gold : m.white}>
            <cylinderGeometry args={[0.004, 0.004, 0.12, 8]} />
          </mesh>
        ))}
      </group>
      {/* notebook */}
      <group position={[-1.0, DESK_Y + 0.012, -0.8]} rotation={[0, 0.2, 0]}>
        <mesh material={m.leather} castShadow>
          <boxGeometry args={[0.2, 0.024, 0.28]} />
        </mesh>
        <mesh position={[0.07, 0.0125, 0]} material={m.gold}>
          <boxGeometry args={[0.012, 0.002, 0.28]} />
        </mesh>
      </group>
      {/* desk lamp */}
      <group position={[1.28, DESK_Y, -1.62]}>
        <mesh position={[0, 0.008, 0]} material={m.metal} castShadow>
          <cylinderGeometry args={[0.08, 0.09, 0.016, 24]} />
        </mesh>
        <mesh position={[0.05, 0.21, 0]} rotation={[0, 0, -0.3]} material={m.metal} castShadow>
          <cylinderGeometry args={[0.007, 0.007, 0.4, 8]} />
        </mesh>
        <mesh position={[0.15, 0.4, 0]} rotation={[0, 0, 0.9]} castShadow>
          <cylinderGeometry args={[0.02, 0.06, 0.11, 20]} />
          <meshStandardMaterial color="#ffe2b8" emissive="#ffd9a0" emissiveIntensity={1.4} />
        </mesh>
      </group>
    </group>
  );
}

export function ExecutiveChair() {
  const m = useMats();
  return (
    <group position={[1.8, 0, 0.2]} rotation={[0, -0.75, 0]}>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation={[0, (i * Math.PI * 2) / 5, 0]}>
          <mesh position={[0.14, 0.1, 0]} material={m.metal} castShadow>
            <boxGeometry args={[0.28, 0.025, 0.04]} />
          </mesh>
          <mesh position={[0.28, 0.035, 0]} material={m.plastic}>
            <sphereGeometry args={[0.035, 12, 10]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.28, 0]} material={m.metal} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 0.36, 12]} />
      </mesh>
      <RoundedBox args={[0.52, 0.09, 0.52]} radius={0.04} smoothness={3} position={[0, 0.5, 0]} material={m.leather} castShadow receiveShadow />
      <RoundedBox args={[0.48, 0.62, 0.08]} radius={0.035} smoothness={3} position={[0, 0.86, -0.25]} rotation={[-0.1, 0, 0]} material={m.leather} castShadow />
      <RoundedBox args={[0.34, 0.2, 0.07]} radius={0.03} smoothness={3} position={[0, 1.28, -0.28]} rotation={[-0.1, 0, 0]} material={m.leather} castShadow />
      {[-0.29, 0.29].map((x) => (
        <group key={x} position={[x, 0, -0.02]}>
          <mesh position={[0, 0.6, 0]} material={m.metal}>
            <boxGeometry args={[0.025, 0.2, 0.025]} />
          </mesh>
          <RoundedBox args={[0.06, 0.04, 0.3]} radius={0.015} smoothness={2} position={[0, 0.71, 0]} material={m.leather} />
        </group>
      ))}
    </group>
  );
}
