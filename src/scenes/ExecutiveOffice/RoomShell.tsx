import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import { useMats } from './materials';
import { drawSky, useCanvasTexture } from './textures';

const WALL_H = 3.6;

export function RoomShell({ low }: { low: boolean }) {
  const m = useMats();
  const sky = useCanvasTexture(1024, 512, drawSky);
  const { gl, invalidate } = useThree();

  // The scene is static, so shadow maps are rendered once and then frozen.
  useEffect(() => {
    if (low) return;
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = true;
    invalidate();
  }, [gl, invalidate, low]);

  return (
    <group>
      {/* Lighting */}
      <ambientLight intensity={0.25} />
      <hemisphereLight args={['#aab6d6', '#1a1410', 0.35]} />
      <directionalLight
        position={[-3, 6, 4]}
        intensity={1.3}
        color="#ffe9cc"
        castShadow={!low}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={6}
        shadow-camera-bottom={-4}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-bias={-0.0004}
      />
      <pointLight position={[0, 2.7, -1.2]} intensity={7} distance={9} color="#ffd7a8" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#bcd0ff" position={[0, 3, -6]} scale={[10, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#ffd9a8" position={[0, 5, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 6, 1]} />
      </Environment>
      {!low && <ContactShadows position={[0, 0.006, -1]} scale={14} blur={2.4} far={3} opacity={0.5} frames={1} resolution={512} />}

      {/* Floor, rug, ceiling */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2.5]} material={m.floor} receiveShadow>
        <planeGeometry args={[12, 11]} />
      </mesh>
      <mesh position={[0, 0.006, -0.6]} material={m.rug} receiveShadow>
        <boxGeometry args={[4.2, 0.012, 3.2]} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, WALL_H, 2.5]} material={m.trim}>
        <planeGeometry args={[12, 11]} />
      </mesh>

      {/* Side walls */}
      {[-6, 6].map((x) => (
        <mesh key={x} rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]} position={[x, WALL_H / 2, 2.5]} material={m.wall} receiveShadow>
          <planeGeometry args={[11, WALL_H]} />
        </mesh>
      ))}

      {/* Back wall with a large window opening (x −2.7…2.7, y 0.85…3.3) */}
      {[-4.35, 4.35].map((x) => (
        <mesh key={x} position={[x, WALL_H / 2, -3]} material={m.wall} receiveShadow>
          <boxGeometry args={[3.3, WALL_H, 0.2]} />
        </mesh>
      ))}
      <mesh position={[0, 0.425, -3]} material={m.wall} receiveShadow>
        <boxGeometry args={[5.4, 0.85, 0.2]} />
      </mesh>
      <mesh position={[0, 3.45, -3]} material={m.wall}>
        <boxGeometry args={[5.4, 0.3, 0.2]} />
      </mesh>

      {/* Window frame, glass and skyline backdrop */}
      {[-2.7, -1.35, 0, 1.35, 2.7].map((x) => (
        <mesh key={x} position={[x, 2.075, -2.92]} material={m.trim}>
          <boxGeometry args={[0.05, 2.45, 0.08]} />
        </mesh>
      ))}
      {[0.85, 2.1, 3.3].map((y) => (
        <mesh key={y} position={[0, y, -2.92]} material={m.trim}>
          <boxGeometry args={[5.45, 0.05, 0.08]} />
        </mesh>
      ))}
      <mesh position={[0, 2.075, -2.95]} material={m.glass}>
        <planeGeometry args={[5.4, 2.45]} />
      </mesh>
      <mesh position={[0, 2.4, -9]}>
        <planeGeometry args={[26, 13]} />
        <meshBasicMaterial map={sky} toneMapped={false} />
      </mesh>

      {/* Baseboards */}
      <mesh position={[0, 0.06, -2.88]} material={m.trim}>
        <boxGeometry args={[12, 0.12, 0.04]} />
      </mesh>
    </group>
  );
}

export function PendantLights({ low }: { low: boolean }) {
  const m = useMats();
  if (low) return null;
  return (
    <group>
      {[-1.6, 0, 1.6].map((x) => (
        <group key={x} position={[x, 0, -1.3]}>
          <mesh position={[0, 3.25, 0]} material={m.metal}>
            <cylinderGeometry args={[0.005, 0.005, 0.7, 6]} />
          </mesh>
          <mesh position={[0, 2.85, 0]} material={m.gold}>
            <cylinderGeometry args={[0.1, 0.22, 0.2, 32, 1, true]} />
          </mesh>
          <mesh position={[0, 2.82, 0]}>
            <sphereGeometry args={[0.06, 16, 12]} />
            <meshBasicMaterial color="#ffe2b8" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
