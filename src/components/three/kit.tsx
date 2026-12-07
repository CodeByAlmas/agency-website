"use client";
import { useEffect, useMemo, useState } from "react";
import { Canvas, useThree, type CanvasProps } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { useInView } from "../use-in-view";

function Studio() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.03);
    scene.environment = env.texture;
    return () => { scene.environment = null; env.dispose(); pmrem.dispose(); };
  }, [gl, scene]);
  return null;
}

/** Canvas tabhi banta hai jab paas aaye, aur screen se bahar hote hi rendering ruk jaati hai. */
export function Stage({ children, className = "", camera = 7, ...rest }: { children: React.ReactNode; className?: string; camera?: number } & Omit<CanvasProps, "children" | "camera">) {
  const [ref, inView] = useInView<HTMLDivElement>("300px");
  const [mounted, setMounted] = useState(false);
  useEffect(() => { if (inView) setMounted(true); }, [inView]);
  return (
    <div ref={ref} className={className} aria-hidden>
      {mounted && (
        <Canvas camera={{ position: [0, 0, camera], fov: 40 }} dpr={[1, 1.75]} frameloop={inView ? "always" : "never"} gl={{ alpha: true }}
          eventSource={document.body} eventPrefix="client" style={{ pointerEvents: "none" }} {...rest}>
          <Studio />
          <directionalLight position={[3, 5, 4]} intensity={1.4} />
          {children}
        </Canvas>
      )}
    </div>
  );
}

export const paint = { color: "#8fa8a6", metalness: 0.55, roughness: 0.38 };
export const shell = { color: "#e4e9ec", metalness: 0.35, roughness: 0.3 };
export const dark = { color: "#1b2027", metalness: 0.65, roughness: 0.38 };
export const steel = { color: "#aeb6bf", metalness: 1, roughness: 0.2 };
export const glow = (c = "#ff3b47") => ({ color: c, emissive: c, emissiveIntensity: 1.8, toneMapped: false });

export function Box({ size, r = 0.08, mat, ...props }: { size: [number, number, number]; r?: number; mat: object } & React.ComponentProps<"mesh">) {
  const geo = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 4, r), [size[0], size[1], size[2], r]);
  return <mesh geometry={geo} {...props}><meshStandardMaterial {...mat} /></mesh>;
}

/** Cylinder from point a to point b (robot ki haddi) */
export function Rod({ a, b, radius, mat }: { a: THREE.Vector3Tuple; b: THREE.Vector3Tuple; radius: number; mat: object }) {
  const { mid, quat, len } = useMemo(() => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
    return { mid: A.clone().add(B).multiplyScalar(0.5), len: d.length(), quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()) };
  }, [a, b]);
  return <mesh position={mid} quaternion={quat}><cylinderGeometry args={[radius, radius, len, 24]} /><meshStandardMaterial {...mat} /></mesh>;
}

export function Joint({ at, r = 0.14 }: { at: THREE.Vector3Tuple; r?: number }) {
  return (
    <group position={at}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r, r, r * 1.5, 32]} /><meshStandardMaterial {...dark} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r * 0.45, r * 0.45, r * 1.7, 24]} /><meshStandardMaterial {...steel} /></mesh>
    </group>
  );
}

export function Label({ text, w, h, color = "#0a0d11", bg = "transparent", ...props }: { text: string; w: number; h: number; color?: string; bg?: string } & React.ComponentProps<"mesh">) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = Math.round((512 * h) / w);
    const g = c.getContext("2d")!;
    if (bg !== "transparent") { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
    g.fillStyle = color; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `700 ${Math.min(c.height * 0.7, 800 / Math.max(4, text.length))}px "Chakra Petch", sans-serif`;
    g.fillText(text, c.width / 2, c.height / 2);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [text, w, h, color, bg]);
  useEffect(() => () => tex.dispose(), [tex]);
  return <mesh {...props}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} transparent toneMapped={false} /></mesh>;
}

/** Gol button par safed handset icon; hangup = true ho toh phone neeche ki taraf. */
export function CallIcon({ hangup = false, ...props }: { hangup?: boolean } & React.ComponentProps<"mesh">) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    g.translate(64, 64);
    if (hangup) g.rotate((135 * Math.PI) / 180);
    g.scale(4, 4); g.translate(-12, -12);
    g.fillStyle = "#fff";
    g.fill(new Path2D("M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [hangup]);
  useEffect(() => () => tex.dispose(), [tex]);
  return <mesh {...props}><planeGeometry args={[0.24, 0.24]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} /></mesh>;
}
