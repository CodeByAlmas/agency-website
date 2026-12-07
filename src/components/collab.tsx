"use client";
import { useEffect, useRef, useState } from "react";
import { Building2, Link2 } from "lucide-react";
import { reducedMotion } from "@/lib/gsap";
import { site } from "@/config/site";
import { useInView } from "./use-in-view";
import { openInquiry } from "./inquiry-modal";

const R = 54, LEN = 2 * Math.PI * R;

/** "Hold to connect": dabaye rakho, data aapke business aur agency ke beech jud jaata hai. */
export default function Collab() {
  const [ref, inView] = useInView<HTMLElement>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const power = useRef(0);
  const holding = useRef(false);
  const fired = useRef(false);
  const ring = useRef<SVGCircleElement>(null);
  const [linked, setLinked] = useState(false);

  const connect = () => {
    if (fired.current) return;
    fired.current = true; holding.current = false; setLinked(true);
    setTimeout(() => openInquiry(), 700);
    setTimeout(() => { fired.current = false; setLinked(false); power.current = 0; }, 2200);
  };

  useEffect(() => {
    if (!inView) return;
    const c = canvas.current!, g = c.getContext("2d")!;
    let raf = 0, t = 0, W = 0, H = 0;
    const size = () => {
      const d = Math.min(2, window.devicePixelRatio);
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    };
    size();
    window.addEventListener("resize", size);
    const calm = reducedMotion();
    const draw = () => {
      power.current = fired.current ? 1 : Math.max(0, Math.min(1, power.current + (holding.current ? 0.014 : -0.03)));
      const p = power.current;
      if (ring.current) ring.current.style.strokeDashoffset = String(LEN * (1 - p));
      if (p >= 1) connect();
      t += calm ? 0 : 0.004 + p * 0.025;
      g.clearRect(0, 0, W, H);
      const tall = W < 768;
      const A = tall ? [W / 2, H * 0.13] : [W * 0.14, H / 2];
      const B = tall ? [W / 2, H * 0.87] : [W * 0.86, H / 2];
      const M = [W / 2, H / 2];
      for (let i = 0; i < 22; i++) {
        const k = (i - 10.5) / 10.5;
        const spread = (tall ? W * 0.42 : H * 0.42) * k * (1 - p * 0.8);
        for (const from of [A, B]) {
          const ctrl = tall ? [M[0] + spread, (from[1] + M[1]) / 2] : [(from[0] + M[0]) / 2, M[1] + spread];
          g.beginPath(); g.moveTo(from[0], from[1]); g.quadraticCurveTo(ctrl[0], ctrl[1], M[0], M[1]);
          g.strokeStyle = from === A ? `rgba(255,59,71,${0.12 + p * 0.35})` : `rgba(255,255,255,${0.12 + p * 0.35})`;
          g.lineWidth = 1; g.stroke();
          const u = (t * (1 + (i % 4) * 0.35) + i * 0.137) % 1, v = 1 - u;
          g.beginPath();
          g.arc(v * v * from[0] + 2 * v * u * ctrl[0] + u * u * M[0], v * v * from[1] + 2 * v * u * ctrl[1] + u * u * M[1], 1.6 + p * 1.8, 0, 7);
          g.fillStyle = from === A ? "#ff3b47" : "#ffffff"; g.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, [inView]);

  const node = "absolute z-10 w-52 rounded-2xl border bg-[#0e0e0e]/90 p-4 text-center backdrop-blur max-md:left-1/2 max-md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2";
  const stop = () => { holding.current = false; };

  return (
    <section ref={ref} aria-label="Connect with us" className="relative h-[760px] overflow-hidden rounded-[40px] bg-ink text-white md:h-[88svh] md:min-h-[600px]">
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <h2 className="display pointer-events-none absolute inset-x-0 top-24 z-10 px-5 text-center text-3xl max-md:sr-only md:text-6xl">Plug your business in.</h2>
      <div className={`${node} border-signal/50 max-md:top-8 md:left-[4%]`}>
        <span className="display mx-auto grid size-14 place-items-center rounded-xl bg-signal text-xl text-ink">{site.mark}</span>
        <p className="display mt-3 text-lg">{site.name}</p>
        <p className="mt-1 font-mono text-xs text-white">{linked ? "linked" : "ready"}</p>
      </div>
      <div className={`${node} border-white/40 max-md:bottom-8 md:right-[4%]`}>
        <span className="mx-auto grid size-14 place-items-center rounded-xl bg-white text-ink"><Building2 /></span>
        <p className="display mt-3 text-lg">Your business</p>
        <p className="mt-1 font-mono text-xs text-white">{linked ? "linked" : "waiting for you"}</p>
      </div>
      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-center">
        <button aria-label="Hold to connect and open the project form"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); holding.current = true; }}
          onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => { if (e.detail === 0) connect(); /* keyboard */ }}
          className="relative grid size-32 touch-none select-none place-items-center rounded-full bg-ink shadow-[0_0_60px_rgb(255_255_255/.45)] transition-transform active:scale-95">
          <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="60" cy="60" r={R} fill="none" stroke="white" strokeOpacity=".15" strokeWidth="6" />
            <circle ref={ring} cx="60" cy="60" r={R} fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeDasharray={LEN} strokeDashoffset={LEN} />
          </svg>
          <Link2 className={`size-9 ${linked ? "text-white" : "text-signal"}`} />
        </button>
        <p className="mt-3 whitespace-nowrap font-mono text-sm" aria-live="polite">{linked ? "Connected" : "Hold to connect"}</p>
      </div>
    </section>
  );
}
