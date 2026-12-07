"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { site } from "@/config/site";
import dynamic from "next/dynamic";

const BootBot = dynamic(() => import("./three/boot-bot"), { ssr: false });

const letters = [...site.name];
const pills = ["AI calling", "Automation", "CRM + ERP", "Websites", "Marketing"];
/** Boot screen: AI model assemble hota hai, agency ka naam (site.name) SaaS style mein aata hai, phir strips khulti hain. */
export default function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const lenis = useLenis();
  const progress = useRef(0);
  const ready = useRef<() => void>(() => {});
  const onReady = useCallback(() => ready.current(), []);

  useEffect(() => { if (done) { lenis?.start(); ScrollTrigger.refresh(); } else lenis?.stop(); }, [done, lenis]);

  useEffect(() => {
    let cancelled = false;
    let run: gsap.core.Tween | undefined;
    let exit: gsap.core.Timeline | undefined;
    const quick = reducedMotion();
    const c = { v: 0 };
    // Counter tabhi shuru hota hai jab 3D model taiyaar ho (ya 2.5s baad, agar WebGL na chale)
    const model = new Promise<void>((r) => { ready.current = () => setTimeout(r, 350); setTimeout(r, 2500); });
    Promise.all([document.fonts.ready, model]).then(() => {
      if (cancelled) return;
      run = gsap.to(c, {
        v: 100, duration: quick ? 0.2 : 3.8, ease: "power1.inOut",
        onUpdate: () => { progress.current = quick ? 1 : c.v / 100; setN(Math.round(c.v)); },
        onComplete: () => {
          const d = quick ? 0.02 : 1;
          exit = gsap.timeline({ onComplete: () => setDone(true), delay: 0.45 * d })
            .to("[data-model]", { scale: 2.4, autoAlpha: 0, duration: 0.7 * d, ease: "power3.in" })
            .to("[data-hud], [data-hello]", { autoAlpha: 0, duration: 0.3 * d }, 0)
            .to("[data-slat]", { yPercent: -101, duration: 0.8 * d, stagger: 0.07 * d, ease: "power4.inOut" }, 0.5 * d);
        },
      });
    });
    return () => { cancelled = true; run?.kill(); exit?.kill(); };
  }, []);

  if (done) return null;
  return (
    <div role="status" aria-label="Loading" className="fixed inset-0 z-[100] overflow-hidden text-white">
      <div className="absolute inset-0 flex" aria-hidden>{Array.from({ length: 6 }, (_, i) => <div key={i} data-slat className="h-full flex-1 bg-ink" style={{ marginRight: -1 }} />)}</div>
      <div data-hud aria-hidden className="grid-dark absolute inset-0" />
      <div data-model aria-hidden className="absolute inset-x-0 top-0 h-[58%]">
        <BootBot progress={progress} onReady={onReady} />
      </div>
      <div data-hello className="absolute inset-x-0 top-[58%] flex flex-col items-center px-4 text-center">
        <p aria-label={site.name} className="display flex max-w-full flex-wrap justify-center text-[clamp(2.2rem,8vw,4.5rem)] leading-tight">
          {letters.map((c, i) => <span key={i} aria-hidden className="boot-letter whitespace-pre" style={{ animationDelay: `${0.5 + i * 0.07}s` }}>{c}</span>)}
        </p>
        <span aria-hidden className="boot-line mt-2 h-1 w-48 rounded-full bg-signal" />
        <p className="boot-up mt-3 max-w-md text-sm text-white/60 md:text-base" style={{ animationDelay: "1.4s" }}>{site.tagline}</p>
        <ul aria-hidden className="mt-4 flex flex-wrap justify-center gap-2">
          {pills.map((p, i) => <li key={p} className="boot-up rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs" style={{ animationDelay: `${1.7 + i * 0.14}s` }}>{p}</li>)}
        </ul>
      </div>
      <div data-hud aria-hidden className="absolute inset-x-0 bottom-5 mx-auto flex w-64 items-center gap-3">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full origin-left rounded-full bg-signal" style={{ transform: `scaleX(${n / 100})` }} /></span>
        <span data-count className="w-10 text-right font-mono text-xs tabular-nums">{n}%</span>
      </div>
    </div>
  );
}
