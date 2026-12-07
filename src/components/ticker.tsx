"use client";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";

/** Bada ghoomta hua text. Scroll karne par tez ho jaata hai aur direction badalta hai. */
export default function Ticker({ words, tone = "dark" }: { words: string[]; tone?: "dark" | "light" }) {
  const track = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducedMotion()) return;
    const loop = gsap.to(track.current, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
    const st = { trigger: track.current, start: "top bottom", end: "bottom top" };
    gsap.timeline({ scrollTrigger: { ...st, onUpdate: (s) => { gsap.to(loop, { timeScale: s.direction * (1 + Math.abs(s.getVelocity()) / 350), duration: 0.2, overwrite: true }); gsap.to(loop, { timeScale: s.direction, delay: 0.3, duration: 0.8 }); } } });
  });
  const row = words.map((w, i) => <span key={w} className="flex items-center gap-8 pr-8">{i % 2 ? <span className="outline-text">{w}</span> : w}<span aria-hidden className="text-[.4em]">✳</span></span>);
  return (
    <div aria-hidden className={`overflow-hidden py-6 ${tone === "dark" ? "bg-ink text-white [--oc:#fff]" : "bg-paper text-ink"}`}>
      <div ref={track} className="display flex w-max whitespace-nowrap text-[clamp(3rem,9vw,8rem)] uppercase leading-none">
        <div className="flex">{row}</div><div className="flex">{row}</div>
      </div>
    </div>
  );
}
