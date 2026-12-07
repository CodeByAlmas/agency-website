"use client";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/config/site";
import { WordmarkLetters } from "./wordmark";
import { pill, Knob } from "./pill";
import { travel } from "./transition";
import { openInquiry } from "./inquiry-modal";

const Core = dynamic(() => import("./three/core"), { ssr: false });

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true };
      // Akshar ek-ek karke aate hain; upar scroll karo toh ulte jaate hain (scrub)
      gsap.from("[data-letter]", { y: 300, opacity: 0, rotate: 8, transformOrigin: "50% 100%", stagger: 0.18, ease: "none", scrollTrigger: { ...st, end: "bottom bottom" } });
      gsap.from("[data-core]", { yPercent: 35, ease: "none", scrollTrigger: st });
    });
  }, { scope: root });

  return (
    <footer ref={root} className="overflow-hidden px-3 pb-6 pt-10 md:px-6">
      <div className="relative">
        <div className="px-[6%]"><WordmarkLetters /></div>
        <div data-core className="pointer-events-none relative z-10 -mx-3 -mt-[8%] h-52 md:-mx-6 md:-mt-[8%] md:h-[32vw] md:max-h-[560px]"><Core /></div>
      </div>
      <div className="-mt-24 rounded-[32px] bg-ink px-5 pb-12 pt-28 text-center text-white md:-mt-[12vw] md:pt-[13vw]">
        <p className="display text-3xl md:text-6xl">© {site.name}</p>
        <p className="mt-2 text-white/60 md:text-xl">{site.tagline}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
          {site.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="rounded-full bg-white/10 px-4 py-2 hover:bg-white hover:text-ink">{s.label}</a>)}
          {site.email && <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>}
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">{site.phone}</a>}
          <span aria-hidden className="inline-block animate-[spin-slow_8s_linear_infinite] text-2xl text-white/50">✳</span>
          <button onClick={() => openInquiry()} className="underline underline-offset-4 hover:text-signal">Say hello</button>
        </div>
      </div>
      <div className="mx-2 flex flex-wrap items-center justify-between gap-3 rounded-b-[28px] bg-[#1c1c1c] p-4 md:p-5">
        <div className="flex flex-wrap gap-2">
          {[["Work", "#work"], ["Services", "#services"], ["Your box", "#box"]].map(([n, h]) => (
            <a key={h} href={h} onClick={(e) => { e.preventDefault(); travel(h); }} className={pill("light")}>{n}<Knob /></a>
          ))}
        </div>
        <a href="#top" className={pill("dark")}>Go up<Knob icon="up" /></a>
      </div>
    </footer>
  );
}
