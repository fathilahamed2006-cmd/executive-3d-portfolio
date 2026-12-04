import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { MeshStandardMaterial, type CanvasTexture, type Group } from 'three';
import { projects } from '../../data/projects';
import { prefersReducedMotion } from '../../utils/motion';
import { CameraRig, type CameraView } from '../shared/CameraRig';
import { Instances, type InstanceDatum } from '../shared/Instances';
import { drawLabel, useCanvasTexture } from '../ExecutiveOffice/textures';

export const ROOM_GAP = 30;
const roomView = (i: number): CameraView => ({ pos: [i * ROOM_GAP, 1.9, 8.5], look: [i * ROOM_GAP, 1.5, -2], offsetRatio: -0.2 });
const ROOM_START: CameraView = { pos: [0, 5.5, 20], look: [0, 1.5, -2] };

function Spin({ speed = 0.1, axis = 'y', children }: { speed?: number; axis?: 'x' | 'y' | 'z'; children: ReactNode }) {
  const ref = useRef<Group>(null);
  const reduced = useMemo(prefersReducedMotion, []);
  useFrame((_, delta) => {
    if (ref.current && !reduced) ref.current.rotation[axis] += delta * speed;
  });
  return <group ref={ref}>{children}</group>;
}

function RoomFrame({ x, accent, children }: { x: number; accent: string; children: ReactNode }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[10, 64]} />
        <meshStandardMaterial color="#121317" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[9.4, 9.5, 96]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      <mesh position={[0, 3.2, -7]}>
        <planeGeometry args={[22, 8]} />
        <meshStandardMaterial color="#0d0e11" roughness={0.9} />
      </mesh>
      {[-7, -3.5, 0, 3.5, 7].map((px) => (
        <mesh key={px} position={[px, 3.2, -6.95]}>
          <boxGeometry args={[0.05, 6, 0.02]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>
      ))}
      <pointLight position={[0, 4.5, 2]} color={accent} intensity={40} distance={16} />
      {children}
    </group>
  );
}

function ExecutiveRoom({ accent }: { accent: string }) {
  return (
    <>
      <mesh position={[0, 0.25, -1.5]}>
        <cylinderGeometry args={[1.5, 1.7, 0.5, 48]} />
        <meshStandardMaterial color="#1a1b20" roughness={0.4} metalness={0.4} />
      </mesh>
      <Spin speed={0.12}>
        <group position={[0, 0.5, -1.5]}>
          <RoundedBox args={[1.5, 0.05, 0.7]} radius={0.015} position={[0, 0.4, 0]}>
            <meshStandardMaterial color="#4a3426" roughness={0.45} />
          </RoundedBox>
          {[-0.34, 0.34].map((mx) => (
            <mesh key={mx} position={[mx, 0.78, -0.15]}>
              <boxGeometry args={[0.6, 0.36, 0.03]} />
              <meshStandardMaterial color="#0f1013" emissive={accent} emissiveIntensity={0.35} />
            </mesh>
          ))}
          <mesh position={[0, 0.5, 0.15]}>
            <boxGeometry args={[0.4, 0.02, 0.26]} />
            <meshStandardMaterial color="#9a9ca3" metalness={0.9} roughness={0.3} />
          </mesh>
        </group>
      </Spin>
      {[0, 1, 2].map((i) => (
        <Spin key={i} speed={0.08 + i * 0.05} axis={i === 1 ? 'x' : 'y'}>
          <mesh position={[0, 1.6, -1.5]} rotation={[Math.PI / 2 + i * 0.4, i * 0.3, 0]}>
            <torusGeometry args={[1.9 + i * 0.5, 0.012, 12, 128]} />
            <meshStandardMaterial color={accent} metalness={1} roughness={0.25} />
          </mesh>
        </Spin>
      ))}
      {[-6, 6].map((px) => (
        <mesh key={px} position={[px, 2.2, -3]}>
          <cylinderGeometry args={[0.28, 0.32, 4.4, 24]} />
          <meshStandardMaterial color="#17181c" metalness={0.6} roughness={0.35} />
        </mesh>
      ))}
    </>
  );
}

function RentalRoom({ accent }: { accent: string }) {
  const daily = useCanvasTexture(320, 100, drawLabel('Daily', accent));
  const weekly = useCanvasTexture(320, 100, drawLabel('Weekly', accent));
  const monthly = useCanvasTexture(320, 100, drawLabel('Monthly', accent));
  const web = useCanvasTexture(320, 100, drawLabel('Web', accent));
  const android = useCanvasTexture(320, 100, drawLabel('Android', accent));
  const ios = useCanvasTexture(320, 100, drawLabel('iOS', accent));
  const podMat = useMemo(() => new MeshStandardMaterial({ color: '#ffffff', roughness: 0.5, metalness: 0.2 }), []);
  useEffect(() => () => podMat.dispose(), [podMat]);
  const pods = useMemo<InstanceDatum[]>(() => {
    const out: InstanceDatum[] = [];
    for (let c = 0; c < 5; c++) for (let r = 0; r < 3; r++) out.push({ p: [-4 + c * 2, 0.25, -6 + r * 1.5 - 0.5], s: [1.2, 0.5, 0.9], c: '#1d1f25' });
    return out;
  }, []);
  const tiers: [number, number, CanvasTexture][] = [[-3, 0.6, daily], [0, 1.1, weekly], [3, 1.6, monthly]];
  const screens: [number, CanvasTexture][] = [[-3.4, web], [0, android], [3.4, ios]];
  return (
    <>
      <Instances data={pods} material={podMat} shadows={false}>
        <boxGeometry args={[1, 1, 1]} />
      </Instances>
      <mesh position={[-2, 0.55, -6.5]}>
        <boxGeometry args={[1.2, 0.1, 0.9]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
      </mesh>
      {tiers.map(([tx, th, tex]) => (
        <group key={tx} position={[tx, 0, 0.5]}>
          <mesh position={[0, th / 2, 0]}>
            <boxGeometry args={[2.2, th, 2]} />
            <meshStandardMaterial color="#17181c" roughness={0.4} metalness={0.3} />
          </mesh>
          <mesh position={[0, th + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.1, 1.9]} />
            <meshBasicMaterial color={accent} transparent opacity={0.18} />
          </mesh>
          <mesh position={[0, th / 2, 1.01]}>
            <planeGeometry args={[1.8, 0.56]} />
            <meshBasicMaterial map={tex} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {screens.map(([sx, tex]) => (
        <group key={sx} position={[sx, 3.4, -6.8]}>
          <RoundedBox args={[2.4, 0.9, 0.08]} radius={0.05}>
            <meshStandardMaterial color="#0f1013" />
          </RoundedBox>
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[2.25, 0.75]} />
            <meshBasicMaterial map={tex} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function ChatRoom({ accent }: { accent: string }) {
  const bubbles = useMemo(() => Array.from({ length: 8 }, (_, i) => ({ a: (i / 8) * Math.PI * 2, y: 1.2 + (i % 3) * 0.7, mine: i % 2 === 0 })), []);
  return (
    <>
      <mesh position={[0, 1.7, -2]}>
        <sphereGeometry args={[0.7, 48, 32]} />
        <meshStandardMaterial color="#14152a" emissive={accent} emissiveIntensity={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.7, -2]} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.1, 0.01, 12, 96]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      <Spin speed={0.15}>
        <group position={[0, 0, -2]}>
          {bubbles.map((b, i) => (
            <group key={i} position={[Math.cos(b.a) * 3.4, b.y, Math.sin(b.a) * 3.4]} rotation={[0, -b.a + Math.PI / 2, 0]}>
              <RoundedBox args={[b.mine ? 1.0 : 0.8, 0.5, 0.16]} radius={0.12} smoothness={3}>
                <meshStandardMaterial color={b.mine ? accent : '#1d1f2b'} roughness={0.4} emissive={accent} emissiveIntensity={b.mine ? 0.15 : 0.05} />
              </RoundedBox>
              {[-0.14, 0, 0.14].map((dx) => (
                <mesh key={dx} position={[dx, 0, 0.09]}>
                  <sphereGeometry args={[0.03, 10, 8]} />
                  <meshBasicMaterial color={b.mine ? '#08090B' : '#F5F3EE'} toneMapped={false} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      </Spin>
    </>
  );
}

const ROOM_BODIES = [ExecutiveRoom, RentalRoom, ChatRoom];

export default function ProjectRoomsScene({ index, low, onFail }: { index: number; low: boolean; onFail: () => void }) {
  const reduced = useMemo(prefersReducedMotion, []);
  const view = useMemo(() => roomView(index), [index]);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const contextLost = useRef<((event: Event) => void) | null>(null);

  useEffect(() => () => {
    if (canvas.current && contextLost.current) canvas.current.removeEventListener('webglcontextlost', contextLost.current);
  }, []);

  return (
    <Canvas
      frameloop={reduced ? 'demand' : 'always'}
      dpr={low ? [1, 1.5] : [1, 2]}
      camera={{ fov: 42, near: 0.1, far: 150, position: ROOM_START.pos }}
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
      <color attach="background" args={['#08090b']} />
      <fog attach="fog" args={['#08090b', 22, 55]} />
      <ambientLight intensity={0.35} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[0, 5, 3]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 6, 1]} />
      </Environment>
      <CameraRig view={view} from={ROOM_START} parallax={!low} />
      {projects.map((p, i) => {
        const Body = ROOM_BODIES[i] ?? ROOM_BODIES[0];
        return (
          <RoomFrame key={p.id} x={i * ROOM_GAP} accent={p.accent}>
            <Body accent={p.accent} />
          </RoomFrame>
        );
      })}
    </Canvas>
  );
}
