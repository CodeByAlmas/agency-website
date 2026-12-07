"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Lehar wali line par chalta text */
export default function WaveText({ text }: { text: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.fromTo("textPath", { attr: { startOffset: "35%" } }, { attr: { startOffset: "-55%" }, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
  }, { scope: root });
  return (
    <div ref={root} className="overflow-hidden py-6">
      <svg viewBox="0 0 1200 260" className="w-[220%] -translate-x-[8%] md:w-full md:translate-x-0" role="img" aria-label={text}>
        <path id="wave-line" d="M-1200 160 C-900 40 -700 280 -400 160 S100 40 400 160 S900 280 1200 160 S1700 40 2000 160 S2500 280 2800 160" fill="none" />
        <text className="display" fontSize="118" fill="currentColor"><textPath href="#wave-line" startOffset="0%">{`${text}  ✳  ${text}  ✳  ${text}`}</textPath></text>
      </svg>
    </div>
  );
}
