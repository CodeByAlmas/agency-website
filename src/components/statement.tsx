"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducedMotion } from "@/lib/gsap";

/** Scroll ke saath ek-ek word grey se kaala hota hai. */
export default function Statement({ label, text }: { label: string; text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    if (reducedMotion()) return;
    SplitText.create(ref.current, {
      type: "words", autoSplit: true,
      onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 50%", scrub: true } }),
    });
  });
  return (
    <div className="mb-12">
      <p className="mb-4 text-sm text-slate">{label}</p>
      <h2 ref={ref} className="display max-w-4xl text-3xl leading-[1.05] md:text-6xl">{text}</h2>
    </div>
  );
}
