"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { services } from "@/config/content";
import SplitHeading from "./split-heading";
import Floaters from "./floaters";
import { openInquiry } from "./inquiry-modal";
import { makeItRain } from "./rain";
import { pill, Knob } from "./pill";

const Brain = dynamic(() => import("./three/brain"), { ssr: false });

export default function Unbox() {
  const stage = useRef<HTMLDivElement>(null);
  const read = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [picked, setPicked] = useState<string[]>([]);

  useGSAP(() => {
    const write = (p: number) => {
      const active = Math.min(services.length, Math.floor(Math.max(0, p - 0.25) / 0.07));
      if (read.current) read.current.innerHTML = `<span>neural activity ${String(Math.round(p * 100)).padStart(3, "0")}%</span><span>nodes 190</span><span>modules online ${active}/${services.length}</span>`;
    };
    if (reducedMotion()) { progress.current = 1; write(1); return; }
    write(0);
    gsap.to(progress, { current: 1, ease: "none", scrollTrigger: { trigger: stage.current, start: "top top", end: "bottom bottom", scrub: 0.5, onUpdate: (s) => write(s.progress) } });
  });

  const toggle = (t: string) => {
    const next = picked.includes(t) ? picked.filter((x) => x !== t) : [...picked, t];
    if (next.length === services.length) makeItRain();
    setPicked(next);
  };

  return (
    <section id="box">
      <div ref={stage} className="relative h-[280vh] bg-ink">
        <div className="grid-dark sticky top-0 flex h-svh flex-col overflow-hidden pt-28 md:pt-32 text-white">
          <Floaters set={1} />
          <h2 className="display relative px-5 text-center text-4xl md:text-6xl">One brain.<br className="md:hidden" /> Every department.</h2>
          <p className="relative mx-auto mt-3 font-mono text-sm text-white/60">scroll to wake it up</p>
          <div className="relative min-h-0 flex-1"><Brain progress={progress} /></div>
          <div ref={read} aria-hidden className="absolute bottom-4 left-5 flex flex-col gap-1 font-mono text-xs text-white/60 md:bottom-8 md:left-10 md:flex-row md:gap-8 [&>span]:before:mr-2 [&>span]:before:content-['▸']" />
        </div>
      </div>
      <div className="bg-paper px-5 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <SplitHeading className="text-4xl md:text-6xl">Build your stack</SplitHeading>
          <p className="mt-4">Pick what your business needs and send it as one project.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {services.map((s) => {
              const on = picked.includes(s.title);
              return (
                <button key={s.id} aria-pressed={on} onClick={() => toggle(s.title)}
                  className={`display flex items-center gap-2 rounded-full border-2 border-ink px-5 py-3 text-lg transition hover:-rotate-2 ${on ? "bg-ink text-white" : "bg-white"}`}>
                  {s.title}{on ? <X className="size-4" /> : <span aria-hidden>+</span>}
                </button>
              );
            })}
          </div>
          <p className="mt-8 font-mono text-sm" aria-live="polite">{picked.length ? `${picked.length} in your stack` : "Your stack is empty. Tap a service to add it."}</p>
          <button disabled={!picked.length} onClick={() => openInquiry(picked.join(", "))} className={`${pill("dark")} mt-4 disabled:opacity-40`}>Send this stack<Knob /></button>
        </div>
      </div>
    </section>
  );
}
