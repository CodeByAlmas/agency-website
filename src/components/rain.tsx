"use client";
import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "@/lib/gsap";

export const makeItRain = () => window.dispatchEvent(new Event("make-it-rain"));
const bits = ["📞", "🤖", "⚡", "📈", "💬", "🚀", "✨"];

export default function Rain() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const run = () => {
      const el = root.current;
      if (!el || reducedMotion()) return;
      // showModal wale dialog ke upar dikhane ke liye andar move karte hain
      (document.querySelector("dialog[open]") ?? document.body).appendChild(el);
      for (let i = 0; i < 48; i++) {
        const s = document.createElement("span");
        s.textContent = bits[i % bits.length];
        s.style.cssText = `position:absolute;left:${Math.random() * 100}%;top:-60px;font-size:${22 + Math.random() * 26}px`;
        el.appendChild(s);
        gsap.to(s, {
          physics2D: { velocity: 50 + Math.random() * 150, angle: 90 + (Math.random() - 0.5) * 50, gravity: 700 },
          rotation: Math.random() * 400 - 200, duration: 2.4, delay: Math.random() * 0.5, onComplete: () => s.remove(),
        });
      }
    };
    window.addEventListener("make-it-rain", run);
    return () => window.removeEventListener("make-it-rain", run);
  }, []);
  // Wrapper React ke control mein rehta hai, sirf andar ka node move hota hai
  return <div><div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[310] overflow-hidden" /></div>;
}
