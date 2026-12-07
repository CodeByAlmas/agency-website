"use client";
import { useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Stage, Box, Rod, Joint, Label, paint, shell, dark, steel, glow } from "./kit";

/** Preloader ka AI model: loading ke saath parts jud-te hain, phir aankh on hoti hai aur woh bolta hai. */
type V = THREE.Vector3Tuple;
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

// Har part apni jagah par `from` se udkar aata hai, progress at..at+0.3 ke beech
function Part({ progress, from, at, spin = 1.5, children }: { progress: RefObject<number>; from: V; at: number; spin?: number; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(() => {
    const k = 1 - ease(((progress.current ?? 0) - at) / 0.3);
    g.current!.position.set(from[0] * k, from[1] * k, from[2] * k);
    g.current!.rotation.set(k * spin, k * spin * 0.6, 0);
    g.current!.visible = k < 0.999;
  });
  return <group ref={g}>{children}</group>;
}

// Dimaag ke aas-paas ghoomta neural network
const nodes: V[] = Array.from({ length: 26 }, (_, i) => {
  const y = 1 - (i / 25) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return [Math.cos(a) * r * 2.25, y * 1.7, Math.sin(a) * r * 1.5];
});
const links = new Float32Array(nodes.flatMap((n, i) => [1, 5].flatMap((s) => (nodes[i + s] ? [...n, ...nodes[i + s]] : []))));

function Network({ progress }: { progress: RefObject<number> }) {
  const g = useRef<THREE.Group>(null);
  const line = useRef<THREE.LineBasicMaterial>(null);
  useFrame(({ clock }) => {
    const p = ease(progress.current ?? 0);
    g.current!.rotation.y = clock.elapsedTime * 0.35;
    g.current!.scale.setScalar(1.5 - p * 0.5);
    line.current!.opacity = p * 0.22;
    g.current!.children.slice(1).forEach((n, i) => n.scale.setScalar(i / nodes.length < p ? 1 + Math.max(0, Math.sin(clock.elapsedTime * 4 + i)) * 0.9 : 0.001));
  });
  return (
    <group ref={g}>
      <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[links, 3]} /></bufferGeometry><lineBasicMaterial ref={line} color="#ff3b47" transparent opacity={0} /></lineSegments>
      {nodes.map((n, i) => <mesh key={i} position={n}><sphereGeometry args={[0.028, 10, 10]} /><meshBasicMaterial color={i % 3 ? "#ffffff" : "#ff3b47"} toneMapped={false} /></mesh>)}
    </group>
  );
}

function Bot({ progress }: { progress: RefObject<number> }) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eye = useRef<THREE.Group>(null);
  const voice = useRef<THREE.Group>(null);
  const hands = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const { width, height } = useThree((s) => s.viewport);
  useFrame(({ pointer, clock }, dt) => {
    const p = progress.current ?? 0, t = clock.elapsedTime, on = ease((p - 0.7) / 0.2);
    const g = body.current!, h = head.current!;
    const s = Math.min(1.1, width / 4.5, height / 5.5);
    g.scale.setScalar(s);
    g.position.y = 0.3 + Math.sin(t * 1.6) * 0.05;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.35 + pointer.x * 0.3 + (1 - ease(p)) * 1.6, 5, dt);
    // Boot hote waqt idhar-udhar scan, phir seedha dekhta hai
    h.rotation.y = Math.sin(t * 3) * 0.28 * on * (1 - ease((p - 0.9) / 0.1)) + pointer.x * 0.3;
    h.rotation.x = THREE.MathUtils.damp(h.rotation.x, -pointer.y * 0.2, 6, dt);
    eye.current!.scale.set(on, on * (Math.sin(t * 2.3) > 0.985 ? 0.1 : 1), 1);
    voice.current!.children.forEach((b, i) => { b.scale.y = 0.15 + on * Math.abs(Math.sin(t * 9 + i * 0.9)) * (1 - Math.abs(i - 4) * 0.13); });
    hands.current!.children.forEach((c, i) => { c.position.y = Math.sin(t * 2 + i * 2) * 0.1; });
    rings.current!.rotation.z = t * 0.9;
    rings.current!.scale.setScalar(ease(p * 1.4));
  });
  return (
    <group ref={body}>
      <Network progress={progress} />
      <group ref={head} position={[0, 0.35, 0]}>
        <Part progress={progress} from={[0, 5, -2]} at={0.18}>
          <Box size={[1.7, 1.4, 1.3]} r={0.28} mat={paint} />
          {[0, 1, 2, 3].map((i) => <Box key={i} size={[0.55, 0.05, 0.1]} r={0.02} mat={dark} position={[0, 0.72, -0.35 + i * 0.18]} />)}
        </Part>
        <Part progress={progress} from={[0, 0, 6]} at={0.34}>
          <Box size={[1.36, 1.06, 0.12]} r={0.06} mat={dark} position={[0, 0, 0.66]} />
          <mesh position={[0, 0.1, 0.77]}><torusGeometry args={[0.3, 0.055, 20, 64]} /><meshStandardMaterial {...steel} /></mesh>
          <mesh position={[0, 0.1, 0.72]} scale={[1, 1, 0.5]}><sphereGeometry args={[0.27, 48, 32]} /><meshPhysicalMaterial color="#05080c" metalness={0.6} roughness={0.04} clearcoat={1} /></mesh>
          <group ref={eye} position={[0, 0.1, 0.87]}>
            <mesh><torusGeometry args={[0.16, 0.022, 12, 48]} /><meshStandardMaterial {...glow()} /></mesh>
            <mesh><circleGeometry args={[0.07, 32]} /><meshStandardMaterial {...glow()} /></mesh>
          </group>
          <group ref={voice} position={[0, -0.34, 0.75]}>
            {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[(i - 4) * 0.085, 0, 0]}><boxGeometry args={[0.042, 0.22, 0.02]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>)}
          </group>
        </Part>
        {[-1, 1].map((x) => (
          <Part key={x} progress={progress} from={[x * 5, 1, 0]} at={0.48} spin={x * 3}>
            <group position={[0.95 * x, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
              <mesh><cylinderGeometry args={[0.4, 0.4, 0.26, 48]} /><meshStandardMaterial {...dark} /></mesh>
              <mesh position={[0, -0.14 * x, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.25, 0.028, 12, 48]} /><meshStandardMaterial {...glow()} /></mesh>
            </group>
          </Part>
        ))}
        <Part progress={progress} from={[0, 4, 0]} at={0.58}>
          <mesh position={[0, 0.1, 0]}><torusGeometry args={[1.0, 0.07, 20, 80, Math.PI]} /><meshStandardMaterial {...dark} /></mesh>
          <Rod a={[0.5, 0.7, -0.3]} b={[0.68, 1.5, -0.4]} radius={0.022} mat={steel} />
          <mesh position={[0.68, 1.52, -0.4]}><sphereGeometry args={[0.075, 20, 20]} /><meshStandardMaterial {...glow()} /></mesh>
        </Part>
      </group>

      <Part progress={progress} from={[0, -4, 0]} at={0.08}>
        <Joint at={[0, -0.5, 0]} r={0.22} />
        <Box size={[1.5, 0.75, 0.9]} r={0.2} mat={shell} position={[0, -1.05, 0]} />
        <mesh position={[0, -1.05, 0.47]}><torusGeometry args={[0.2, 0.035, 16, 48]} /><meshStandardMaterial {...steel} /></mesh>
        <mesh position={[0, -1.05, 0.47]}><circleGeometry args={[0.13, 32]} /><meshStandardMaterial {...glow()} /></mesh>
        <Label text="AI-CORE" w={0.5} h={0.12} position={[-0.45, -0.84, 0.456]} />
        {[-1, 1].map((x) => <Joint key={x} at={[x * 0.86, -0.9, 0]} r={0.19} />)}
      </Part>
      <group ref={hands}>
        {[-1, 1].map((x) => (
          <group key={x}>
            <Part progress={progress} from={[x * 4, -2, 2]} at={0.55}>
              <Rod a={[x * 0.95, -0.95, 0]} b={[x * 1.4, -1.25, 0.2]} radius={0.085} mat={paint} />
              <Joint at={[x * 1.4, -1.25, 0.2]} r={0.13} />
              <Rod a={[x * 1.4, -1.25, 0.2]} b={[x * 1.55, -0.65, 0.65]} radius={0.065} mat={shell} />
              <Box size={[0.26, 0.26, 0.2]} r={0.08} mat={dark} position={[x * 1.56, -0.55, 0.7]} />
            </Part>
          </group>
        ))}
      </group>
      <group position={[0, -1.7, 0]} rotation={[-1.25, 0, 0]}>
        <group ref={rings}>
          <mesh><torusGeometry args={[1.35, 0.012, 8, 100, Math.PI * 1.5]} /><meshBasicMaterial color="#ff3b47" toneMapped={false} /></mesh>
          <mesh><torusGeometry args={[1.65, 0.006, 8, 100]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.35} /></mesh>
        </group>
      </group>
    </group>
  );
}

export default function BootBot({ progress, onReady }: { progress: RefObject<number>; onReady: () => void }) {
  return (
    <Stage className="size-full" camera={7.4} onCreated={onReady}>
      <pointLight position={[-3, 1, 2]} color="#ff3b47" intensity={14} />
      <Bot progress={progress} />
    </Stage>
  );
}
