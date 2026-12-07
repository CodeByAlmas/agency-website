"use client";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Stage, Box, Rod, Joint, Label, paint, shell, dark, steel, glow } from "./kit";
import { voice } from "@/lib/voice";
import { face, type Mood } from "@/lib/mood";

/** Lens ke andar ka chehra: canvas par banta hai, mood ke hisaab se badalta hai */
function drawFace(c: CanvasRenderingContext2D, mood: Mood, blink: boolean, mouthOpen: number, t: number) {
  const col = "#ff3b47";
  c.clearRect(0, 0, 256, 256);
  c.save(); c.shadowColor = col; c.shadowBlur = 18; c.strokeStyle = col; c.fillStyle = col; c.lineCap = "round"; c.lineWidth = 13;
  const L = 88, R = 168, ey = 112;
  const eye = (x: number, y: number, w = 14, h = 19) => { c.beginPath(); c.ellipse(x, y, w, blink ? 2.5 : h, 0, 0, Math.PI * 2); c.fill(); };
  const line = (x1: number, y1: number, x2: number, y2: number) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  const arc = (x: number, y: number, r: number, a: number, b: number) => { c.beginPath(); c.arc(x, y, r, a * Math.PI, b * Math.PI); c.stroke(); };
  const mouth = (x: number, y: number, w: number) => { if (mouthOpen > 0.05) { c.beginPath(); c.ellipse(x, y + 4, w * 0.55, 6 + mouthOpen * 24, 0, 0, Math.PI * 2); c.fill(); return true; } return false; };
  switch (mood) {
    case "happy":
      if (blink) { line(L - 16, ey + 4, L + 16, ey + 4); line(R - 16, ey + 4, R + 16, ey + 4); } else { arc(L, ey + 14, 19, 1, 2); arc(R, ey + 14, 19, 1, 2); }
      if (!mouth(128, 170, 70)) arc(128, 150, 44, 0.12, 0.88);
      break;
    case "angry":
      eye(L, ey + 8, 15, 11); eye(R, ey + 8, 15, 11);
      c.lineWidth = 15; line(L - 30, ey - 22, L + 22, ey - 2); line(R + 30, ey - 22, R - 22, ey - 2); c.lineWidth = 13;
      if (!mouth(128, 186, 60)) arc(128, 218, 38, 1.2, 1.8);
      break;
    case "sad":
      eye(L, ey + 10, 14, 17); eye(R, ey + 10, 14, 17);
      line(L - 28, ey - 8, L + 22, ey - 26); line(R + 28, ey - 8, R - 22, ey - 26);
      if (!mouth(128, 186, 44)) arc(128, 214, 30, 1.15, 1.85);
      break;
    case "surprised":
      c.lineWidth = 9; c.beginPath(); c.arc(L, ey, 21, 0, 7); c.stroke(); c.beginPath(); c.arc(R, ey, 21, 0, 7); c.stroke(); c.lineWidth = 13;
      eye(L, ey, 6, blink ? 2 : 8); eye(R, ey, 6, blink ? 2 : 8);
      c.beginPath(); c.ellipse(128, 184, 15, 9 + mouthOpen * 14 + 10, 0, 0, 7); c.stroke();
      break;
    case "thinking":
      eye(L + 12, ey - 8, 13, 16); eye(R + 12, ey - 8, 13, 16);
      line(L - 12, ey - 40, L + 28, ey - 46);
      for (let i = 0; i < 3; i++) { c.globalAlpha = 0.35 + 0.65 * Math.max(0, Math.sin(t * 5 - i * 1.1)); c.beginPath(); c.arc(100 + i * 28, 184, 7, 0, 7); c.fill(); }
      c.globalAlpha = 1;
      break;
    default:
      eye(L, ey); eye(R, ey);
      if (!mouth(128, 176, 54)) line(108, 178, 148, 178);
  }
  c.restore();
}

/** "AGENT-01": headset wala calling robot. Poora code se bana hai. */
function Leg({ x, z, phase }: { x: number; z: number; phase: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    ref.current!.rotation.x = Math.sin(clock.elapsedTime * 1.6 + phase) * 0.09;
    ref.current!.rotation.z = Math.sin(clock.elapsedTime * 1.1 + phase) * 0.05;
  });
  const knee: THREE.Vector3Tuple = [x * 0.55, -0.75, z];
  const foot: THREE.Vector3Tuple = [x * 0.35, -1.65, z + 0.25];
  return (
    <group ref={ref} position={[x * 0.6, -0.75, z * 0.4]}>
      <Joint at={[0, 0, 0]} r={0.17} />
      <Rod a={[0, 0, 0]} b={knee} radius={0.085} mat={paint} />
      <Rod a={[0, 0.02, 0.12]} b={[knee[0], knee[1] + 0.05, knee[2] + 0.1]} radius={0.025} mat={steel} />
      <Joint at={knee} />
      <Rod a={knee} b={foot} radius={0.065} mat={shell} />
      <mesh position={[foot[0], foot[1] - 0.18, foot[2]]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.085, 0.42, 24]} /><meshStandardMaterial {...dark} /></mesh>
    </group>
  );
}

function Robot({ scroll }: { scroll: RefObject<number> }) {
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const width = useThree((s) => s.viewport.width);
  const mouth = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const label = useRef<THREE.Group>(null);
  const [tex, ctx, key] = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 256;
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return [t, cv.getContext("2d")!, { v: "" } as { v: string }] as const;
  }, []);
  useFrame(({ pointer, clock }, dt) => {
    const s = scroll.current ?? 0, t = clock.elapsedTime;
    const g = body.current!, h = head.current!;
    // Bolte waqt naam ki jagah awaaz ki waves, aur aankh dhadakti hai
    mouth.current!.visible = voice.speaking;
    label.current!.visible = !voice.speaking;
    mouth.current!.children.forEach((b, i) => { b.scale.y = 0.2 + Math.abs(Math.sin(t * 11 + i * 1.1)) * (1 - Math.abs(i - 4) * 0.14); });
    // Chehra: sirf badalne par dobara draw
    const mood = face.mood, blink = t % 4.2 < 0.13;
    const open = voice.speaking ? Math.abs(Math.sin(t * 11)) * 0.9 : 0;
    const k = `${mood}|${blink}|${Math.round(open * 5)}|${mood === "thinking" ? Math.round(t * 8) : 0}`;
    if (k !== key.v) { key.v = k; drawFace(ctx, mood, blink, open, t); tex.needsUpdate = true; }
    const angry = mood === "angry", happy = mood === "happy";
    pulse.current!.scale.setScalar((voice.speaking ? 1 + Math.abs(Math.sin(t * 8)) * 0.28 : 1) * (angry ? 1 + Math.abs(Math.sin(t * 14)) * 0.12 : 1));
    g.position.y = Math.sin(t * 1.4) * 0.09 + 0.55 + s * 1.2 + (happy ? Math.abs(Math.sin(t * 5)) * 0.1 : 0);
    h.rotation.z = THREE.MathUtils.damp(h.rotation.z, angry ? Math.sin(t * 38) * 0.035 : happy ? Math.sin(t * 4) * 0.07 : mood === "sad" ? -0.06 : 0, 12, dt);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, face.attending ? -0.12 : -0.5 + pointer.x * 0.35 + s * 2.4, 4, dt);
    h.rotation.y = THREE.MathUtils.damp(h.rotation.y, face.attending ? 0 : pointer.x * 0.35, 6, dt);
    h.rotation.x = THREE.MathUtils.damp(h.rotation.x, -pointer.y * 0.25 + (mood === "sad" ? 0.22 : mood === "surprised" ? -0.12 : 0), 6, dt);
    g.scale.setScalar(Math.min(1.08, Math.max(0.68, width / 4.4)));
  });
  return (
    <group ref={body}>
      <group ref={head}>
        <Box size={[1.55, 1.35, 1.3]} r={0.22} mat={paint} />
        <Box size={[1.2, 1.0, 0.12]} r={0.05} mat={shell} position={[0, 0, 0.66]} />
        {/* lens */}
        <mesh position={[0, 0.02, 0.76]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.38, 0.42, 0.18, 48]} /><meshStandardMaterial {...dark} /></mesh>
        <mesh position={[0, 0.02, 0.87]}><torusGeometry args={[0.29, 0.05, 20, 64]} /><meshStandardMaterial {...steel} /></mesh>
        <mesh position={[0, 0.02, 0.8]} scale={[1, 1, 0.55]}><sphereGeometry args={[0.24, 48, 32]} /><meshPhysicalMaterial color="#05080c" metalness={0.6} roughness={0.04} clearcoat={1} /></mesh>
        <mesh position={[0.1, 0.12, 0.975]}><sphereGeometry args={[0.022, 16, 16]} /><meshStandardMaterial {...glow("#ffffff")} /></mesh>
        <mesh ref={pulse} position={[0, 0.02, 0.92]}><torusGeometry args={[0.215, 0.013, 12, 64]} /><meshStandardMaterial {...glow()} /></mesh>
        <mesh position={[0, 0.02, 0.95]}><planeGeometry args={[0.4, 0.4]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} /></mesh>
        {[-1, 1].map((x) => [-1, 1].map((y) => (
          <mesh key={`${x}${y}`} position={[x * 0.5, y * 0.4, 0.73]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.04, 0.04, 0.04, 16]} /><meshStandardMaterial {...steel} /></mesh>
        )))}
        <group ref={label}><Label text="AGENT-01" w={0.62} h={0.13} position={[0, -0.42, 0.725]} /></group>
        <group ref={mouth} position={[0, -0.42, 0.74]} visible={false}>
          {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[(i - 4) * 0.075, 0, 0]}><boxGeometry args={[0.038, 0.17, 0.02]} /><meshBasicMaterial color="#ff3b47" toneMapped={false} /></mesh>)}
        </group>
        {/* headset */}
        <mesh position={[0, 0.1, 0]}><torusGeometry args={[0.93, 0.07, 20, 80, Math.PI]} /><meshStandardMaterial {...dark} /></mesh>
        {[-1, 1].map((x) => (
          <group key={x} position={[0.88 * x, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh><cylinderGeometry args={[0.38, 0.38, 0.26, 48]} /><meshStandardMaterial {...dark} /></mesh>
            <mesh position={[0, -0.14 * x, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.24, 0.025, 12, 48]} /><meshStandardMaterial {...glow()} /></mesh>
          </group>
        ))}
        <Rod a={[-0.96, -0.15, 0.1]} b={[-0.85, -0.6, 0.75]} radius={0.035} mat={steel} />
        <Rod a={[-0.85, -0.6, 0.75]} b={[-0.35, -0.65, 1.0]} radius={0.035} mat={steel} />
        <Box size={[0.24, 0.13, 0.13]} r={0.06} mat={dark} position={[-0.28, -0.65, 1.01]} />
        {/* antenna */}
        <Rod a={[0.45, 0.65, -0.3]} b={[0.6, 1.4, -0.4]} radius={0.022} mat={dark} />
        <mesh position={[0.6, 1.42, -0.4]}><sphereGeometry args={[0.065, 20, 20]} /><meshStandardMaterial {...glow()} /></mesh>
        {[0, 1, 2, 3].map((i) => <Box key={i} size={[0.5, 0.05, 0.1]} r={0.02} mat={dark} position={[0, 0.7, -0.35 + i * 0.18]} />)}
      </group>
      <Box size={[0.95, 0.32, 0.85]} r={0.1} mat={dark} position={[0, -0.82, 0]} />
      <Leg x={-0.8} z={0.45} phase={0} /><Leg x={0.8} z={0.45} phase={2} />
      <Leg x={-0.9} z={-0.55} phase={4} /><Leg x={0.9} z={-0.55} phase={1} />
    </group>
  );
}

export default function RobotScene({ scroll }: { scroll: RefObject<number> }) {
  return <Stage className="size-full" camera={7.4}><Robot scroll={scroll} /></Stage>;
}
