"use client";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Stage, Label } from "./kit";
import { services } from "@/config/content";

/**
 * AI "dimaag": scroll karne par nodes bikharte hain, links jud-te hain, signals daudte hain
 * aur 8 services ke modules ek ek karke jaagte hain. `progress` 0..1.
 */
const N = 190, R = 2.1;
const short = ["CALLS", "AGENTS", "AUTOMATE", "CRM", "ERP", "WEB", "ADS", "DESIGN"];

function build() {
  const rnd = (i: number) => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    const k = R * (0.82 + rnd(i) * 0.3);
    pts.push(new THREE.Vector3(Math.cos(a) * r * k, y * k * 0.9, Math.sin(a) * r * k));
  }
  const edges: [number, number][] = [];
  pts.forEach((p, i) => {
    pts.map((q, j) => [j, p.distanceTo(q)] as const).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 3)
      .forEach(([j, d]) => { if (d < 1.25 && i < j) edges.push([i, j]); });
  });
  return { pts, edges };
}

function Brain({ progress }: { progress: RefObject<number> }) {
  const root = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.Points>(null);
  const links = useRef<THREE.LineSegments>(null);
  const sig = useRef<THREE.Points>(null);
  const core = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Group>(null);
  const tags = useRef<THREE.Group>(null);
  const camera = useThree((s) => s.camera);
  const width = useThree((s) => s.viewport.width);
  const { pts, edges } = useMemo(build, []);

  const nodePos = useMemo(() => new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z])), [pts]);
  const linkPos = useMemo(() => new Float32Array(edges.length * 6), [edges]);
  const sigPos = useMemo(() => new Float32Array(48 * 3), []);
  const home = useMemo(() => services.map((_, i) => {
    const a = (i / services.length) * Math.PI * 2 + 0.4;
    return new THREE.Vector3(Math.cos(a) * 4.1, Math.sin(i * 1.9) * 1.5, Math.sin(a) * 1.9);
  }), []);

  useFrame(({ pointer, clock }, dt) => {
    const p = progress.current ?? 0, t = clock.elapsedTime;
    const e = 1 - Math.pow(1 - Math.min(1, p * 1.6), 3);
    const g = root.current!;
    g.rotation.y += dt * (0.12 + e * 0.1);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, pointer.y * -0.25, 3, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, pointer.x * 0.12, 3, dt);
    g.scale.setScalar(Math.min(1.1, width / 9.4) * (0.85 + e * 0.15));

    // nodes: center se bahar, thodi saans
    const np = nodes.current!.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < N; i++) {
      const s = (0.04 + e * 0.96) * (1 + Math.sin(t * 1.4 + i) * 0.015);
      np.setXYZ(i, pts[i].x * s, pts[i].y * s, pts[i].z * s);
    }
    np.needsUpdate = true;
    const lp = links.current!.geometry.attributes.position as THREE.BufferAttribute;
    edges.forEach(([a, b], i) => {
      const s = 0.04 + e * 0.96;
      lp.setXYZ(i * 2, pts[a].x * s, pts[a].y * s, pts[a].z * s);
      lp.setXYZ(i * 2 + 1, pts[b].x * s, pts[b].y * s, pts[b].z * s);
    });
    lp.needsUpdate = true;
    (links.current!.material as THREE.LineBasicMaterial).opacity = 0.08 + e * 0.35;

    // signals: edges par daudte pulses
    const sp = sig.current!.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < 48; i++) {
      const [a, b] = edges[(i * 7) % edges.length], f = (t * (0.35 + (i % 5) * 0.08) + i * 0.37) % 1, s = 0.04 + e * 0.96;
      sp.setXYZ(i, THREE.MathUtils.lerp(pts[a].x, pts[b].x, f) * s, THREE.MathUtils.lerp(pts[a].y, pts[b].y, f) * s, THREE.MathUtils.lerp(pts[a].z, pts[b].z, f) * s);
    }
    sp.needsUpdate = true;
    (sig.current!.material as THREE.PointsMaterial).opacity = e;

    core.current!.scale.setScalar(0.32 + e * 0.2 + Math.sin(t * 2.2) * 0.03);
    core.current!.rotation.set(t * 0.4, t * 0.6, 0);
    ring.current!.rotation.set(Math.PI / 2.4, 0, t * 0.5);
    ring.current!.scale.setScalar(e);

    tags.current!.children.forEach((c, i) => {
      const f = THREE.MathUtils.smoothstep(p, 0.3 + i * 0.07, 0.42 + i * 0.07);
      c.position.copy(home[i]).multiplyScalar(f);
      c.scale.setScalar(Math.max(0.001, f));
      c.quaternion.copy(camera.quaternion).premultiply(g.quaternion.clone().invert());
    });
  });

  return (
    <group ref={root}>
      <points ref={nodes}><bufferGeometry><bufferAttribute attach="attributes-position" args={[nodePos.slice(), 3]} /></bufferGeometry><pointsMaterial color="#ffffff" size={0.07} sizeAttenuation toneMapped={false} /></points>
      <lineSegments ref={links}><bufferGeometry><bufferAttribute attach="attributes-position" args={[linkPos, 3]} /></bufferGeometry><lineBasicMaterial color="#ffffff" transparent opacity={0.1} /></lineSegments>
      <points ref={sig}><bufferGeometry><bufferAttribute attach="attributes-position" args={[sigPos, 3]} /></bufferGeometry><pointsMaterial color="#ffffff" size={0.17} transparent sizeAttenuation toneMapped={false} depthWrite={false} blending={THREE.AdditiveBlending} /></points>
      <mesh ref={core}>
        <icosahedronGeometry args={[1, 1]} /><meshBasicMaterial color="#ffffff" wireframe toneMapped={false} />
      </mesh>
      <mesh scale={0.22}><sphereGeometry args={[1, 32, 32]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>
      <group ref={ring}>
        <mesh><torusGeometry args={[2.9, 0.008, 6, 160]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.6} /></mesh>
        <mesh rotation={[0.5, 0, 0]}><torusGeometry args={[3.3, 0.006, 6, 160, Math.PI * 1.3]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.35} /></mesh>
      </group>
      <group ref={tags}>
        {short.map((s) => <group key={s}><Label text={s} w={1.3} h={0.4} color="#0a0a0a" bg="#ffffff" /></group>)}
      </group>
    </group>
  );
}

export default function BrainScene({ progress }: { progress: RefObject<number> }) {
  return <Stage className="size-full" camera={6.9}><Brain progress={progress} /></Stage>;
}
