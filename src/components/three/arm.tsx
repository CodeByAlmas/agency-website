"use client";
import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Stage, Box, Rod, Joint, Label, CallIcon, paint, shell, dark, steel, glow } from "./kit";

/** Robotic arm jo ek ringing phone aapki taraf badha raha hai. */
function Arm() {
  const root = useRef<THREE.Group>(null);
  const phone = useRef<THREE.Group>(null);
  const width = useThree((s) => s.viewport.width);
  useFrame(({ pointer, clock }, dt) => {
    const t = clock.elapsedTime;
    root.current!.rotation.y = THREE.MathUtils.damp(root.current!.rotation.y, pointer.x * 0.25, 3, dt);
    root.current!.position.y = Math.sin(t) * 0.07;
    root.current!.scale.setScalar(Math.min(1, width / 5.4));
    const ringing = t % 3 < 0.9 ? 1 : 0;
    phone.current!.rotation.z = 0.12 + Math.sin(t * 45) * 0.05 * ringing;
    phone.current!.rotation.y = -0.35 + pointer.x * 0.3;
  });
  return (
    <group ref={root}>
      <group ref={phone} position={[-1.1, 0.55, 0.2]}>
        <Box size={[1.35, 2.6, 0.2]} r={0.1} mat={shell} />
        <Box size={[1.2, 2.42, 0.04]} r={0.015} mat={dark} position={[0, 0, 0.1]} />
        <Label text="Incoming call" w={1.05} h={0.26} color="#ffffff" position={[0, 0.65, 0.125]} />
        <Label text="Your customer" w={1.05} h={0.2} color="#ff3b47" position={[0, 0.38, 0.125]} />
        {([[-0.3, "#e5232f", true], [0.3, "#16a34a", false]] as const).map(([x, c, hangup]) => (
          <group key={c} position={[x, -0.75, 0.13]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.21, 0.21, 0.05, 40]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>
            <CallIcon hangup={hangup} position={[0, 0, 0.03]} />
          </group>
        ))}
      </group>
      {/* gripper + arm */}
      {[0.35, -0.55].map((y) => <Box key={y} size={[0.42, 0.18, 0.42]} r={0.05} mat={dark} position={[-0.32, y + 0.4, 0.2]} />)}
      <Box size={[0.3, 1.2, 0.5]} r={0.08} mat={paint} position={[-0.05, 0.3, 0.15]} />
      <Joint at={[0.35, 0.25, 0.15]} r={0.28} />
      <Rod a={[0.35, 0.25, 0.15]} b={[1.6, -0.55, 0]} radius={0.17} mat={shell} />
      <Rod a={[0.4, 0.55, 0.15]} b={[1.5, -0.15, 0]} radius={0.04} mat={dark} />
      <Joint at={[1.6, -0.55, 0]} r={0.36} />
      <Rod a={[1.6, -0.55, 0]} b={[3.6, 0.2, -0.4]} radius={0.22} mat={paint} />
      <Rod a={[1.6, -0.9, 0]} b={[3.6, -0.2, -0.4]} radius={0.06} mat={steel} />
      <Box size={[0.7, 0.42, 0.5]} r={0.1} mat={shell} position={[2.35, -0.28, -0.12]} rotation={[0, 0, 0.36]} />
      <Joint at={[3.6, 0.2, -0.4]} r={0.42} />
      <Rod a={[3.6, 0.2, -0.4]} b={[6, -1, -0.6]} radius={0.24} mat={shell} />
    </group>
  );
}
export default function ArmScene() { return <Stage className="size-full" camera={7}><Arm /></Stage>; }
