"use client";
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Stage, Box, Label, shell, dark, steel, glow } from "./kit";
import { site } from "@/config/site";

/** Footer ka bada "AI power core": kaanch ke andar dhadakte cells, armour plates, handle. */
function hull(w: number, h: number, cut: number, depth: number, hole?: [number, number, number]) {
  const octagon = <T extends THREE.Path>(p: T, W: number, H: number, c: number) => {
    const x = W / 2, y = H / 2;
    p.moveTo(-x + c, -y); p.lineTo(x - c, -y); p.lineTo(x, -y + c); p.lineTo(x, y - c); p.lineTo(x - c, y);
    p.lineTo(-x + c, y); p.lineTo(-x, y - c); p.lineTo(-x, -y + c); p.closePath();
    return p;
  };
  const s = octagon(new THREE.Shape(), w, h, cut);
  if (hole) s.holes.push(octagon(new THREE.Path(), ...hole));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.1, bevelSegments: 3 });
  g.translate(0, 0, -depth / 2);
  return g;
}

const cells = Array.from({ length: 11 }, (_, i) => -2.75 + i * 0.55);

function Core() {
  const root = useRef<THREE.Group>(null);
  const glows = useRef<THREE.Group>(null);
  const { width, height } = useThree((s) => s.viewport);
  const back = useMemo(() => hull(9, 2.5, 0.75, 0.7), []);
  const frame = useMemo(() => hull(9, 2.5, 0.75, 0.4, [7, 1.55, 0.5]), []);
  useFrame(({ pointer, clock }, dt) => {
    const g = root.current!, t = clock.elapsedTime;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.3, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.14 - pointer.y * 0.2, 3, dt);
    g.rotation.z = Math.sin(t * 0.6) * 0.02 - 0.03;
    g.position.y = Math.sin(t * 1.1) * 0.08;
    g.scale.setScalar(Math.min(width / 11.4, height / 4));
    glows.current!.children.forEach((c, i) => {
      ((c as THREE.Mesh).material as THREE.MeshStandardMaterial).emissiveIntensity = 0.5 + Math.max(0, Math.sin(t * 3 - i * 0.55)) * 2.4;
    });
  });
  return (
    <group ref={root}>
      <mesh geometry={back} position={[0, 0, -0.25]}><meshStandardMaterial {...dark} /></mesh>
      <mesh geometry={frame} position={[0, 0, 0.36]}><meshStandardMaterial color="#2c333d" metalness={0.8} roughness={0.32} /></mesh>
      {/* andar ke cells */}
      <Box size={[6.9, 1.45, 0.1]} r={0.04} mat={{ color: "#3a0b10", metalness: 0.3, roughness: 0.5 }} position={[0, 0, 0.18]} />
      <group ref={glows}>
        {cells.map((x) => (
          <mesh key={x} position={[x, 0, 0.36]}><capsuleGeometry args={[0.13, 0.82, 6, 20]} /><meshStandardMaterial color="#ff3b47" emissive="#ff2030" emissiveIntensity={1} toneMapped={false} /></mesh>
        ))}
      </group>
      {cells.slice(0, -1).map((x) => <Box key={x} size={[0.07, 1.5, 0.12]} r={0.02} mat={steel} position={[x + 0.275, 0, 0.42]} />)}
      {/* kaanch */}
      <mesh position={[0, 0, 0.6]}><planeGeometry args={[7, 1.55]} /><meshPhysicalMaterial color="#ffd5d8" transparent opacity={0.14} roughness={0.04} metalness={0.2} clearcoat={1} depthWrite={false} /></mesh>
      <Label text={`${site.mark} AI CORE 24/7`} w={2.6} h={0.34} color="#ffffff" bg="#0a0d11" position={[1.85, -0.5, 0.64]} />
      {/* kono ke armour plates */}
      {[-1, 1].map((x) => (
        <group key={x}>
          {[-1, 1].map((y) => (
            <group key={y} position={[x * 3.5, y * 0.82, 0.68]} rotation={[0, 0, x * y * -0.28]}>
              <Box size={[1.5, 0.5, 0.22]} r={0.09} mat={shell} />
              <Box size={[0.65, 0.11, 0.06]} r={0.03} mat={dark} position={[0, 0, 0.12]} />
              {[-0.58, 0.58].map((sx) => <mesh key={sx} position={[sx, 0, 0.12]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.07, 0.07, 0.05, 6]} /><meshStandardMaterial {...steel} /></mesh>)}
            </group>
          ))}
          <group position={[x * 4.55, 0, 0]}>
            <Box size={[0.55, 1.15, 0.95]} r={0.16} mat={shell} />
            {[-0.28, 0, 0.28].map((y) => <Box key={y} size={[0.28, 0.1, 0.08]} r={0.03} mat={y === 0 ? glow() : dark} position={[0, y, 0.49]} />)}
          </group>
          <Box size={[0.18, 0.75, 0.2]} r={0.07} mat={steel} position={[x * 3.9, 0, 0.68]} />
        </group>
      ))}
      {/* upar ka handle aur chetavni plate */}
      <mesh position={[-1.7, 1.28, 0]}><torusGeometry args={[0.42, 0.09, 16, 48, Math.PI]} /><meshStandardMaterial {...steel} /></mesh>
      <Box size={[2.5, 0.34, 0.12]} r={0.05} mat={steel} position={[0.7, 1.02, 0.66]} />
      <Label text="HANDLE WITH CURIOSITY" w={2.2} h={0.24} position={[0.7, 1.02, 0.73]} />
      <Box size={[3.2, 0.16, 0.16]} r={0.06} mat={glow()} position={[0, -1.03, 0.62]} />
    </group>
  );
}
export default function CoreScene() {
  return <Stage className="size-full" camera={7}><pointLight position={[0, -1, 3]} color="#ff3b47" intensity={8} /><Core /></Stage>;
}
