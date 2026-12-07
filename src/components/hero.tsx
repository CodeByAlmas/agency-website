"use client";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/config/site";
import Wordmark from "./wordmark";
import Hud from "./hud";
import { pill, Knob } from "./pill";
import { travel } from "./transition";
import { openAsk } from "./ask-ai";
import { Mic } from "lucide-react";

const Robot = dynamic(() => import("./three/robot"), { ssr: false });

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const scroll = useRef(0);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(scroll, { current: 1, ease: "none", scrollTrigger: st });
      gsap.to("[data-word]", { yPercent: 40, ease: "none", scrollTrigger: st });
      gsap.to("[data-cue]", { autoAlpha: 0, scrollTrigger: { start: 0, end: 160, scrub: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative h-svh min-h-[620px] overflow-hidden">
      <Hud />
      <h1 className="sr-only">{site.name}: {site.tagline}</h1>
      <div data-word className="absolute inset-x-[4%] top-[17%] md:inset-x-[10%] md:top-[9%]"><Wordmark /></div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[17%] top-[8%] md:bottom-0 md:left-[12%]"><Robot scroll={scroll} /></div>
      {/* Robot par click = usse baat karo */}
      <button onClick={openAsk} aria-label="Talk to the robot" tabIndex={-1} data-cursor="Talk" className="absolute left-1/2 top-[22%] z-10 h-[34%] w-44 -translate-x-1/2 cursor-pointer rounded-full md:left-[56%] md:w-60" />
      <button onClick={openAsk} className="absolute bottom-[13.5rem] left-5 z-20 flex h-12 items-center gap-3 rounded-full bg-ink pl-1.5 pr-5 text-xs font-medium uppercase text-white transition-transform hover:scale-[1.04] md:bottom-32 md:left-auto md:right-10">
        <span className="relative grid size-9 place-items-center rounded-full bg-white text-ink"><span className="absolute inset-0 animate-ping rounded-full bg-white/50" /><Mic className="relative size-4" /></span>
        Ask our AI, it speaks
      </button>
      <p className="display absolute bottom-16 left-5 z-10 text-[2rem] leading-[1.05] md:bottom-14 md:left-[10%] md:text-5xl">
        {site.slogan[0]}<br />{site.slogan[1]}
      </p>
      <a href="#lab" onClick={(e) => { e.preventDefault(); travel("#lab"); }} className={`${pill("dark")} absolute bottom-40 left-5 z-20 md:bottom-14 md:left-auto md:right-10`}>Try the live demos<Knob /></a>
      <p data-cue className="absolute bottom-5 left-5 text-sm text-slate md:bottom-14 md:left-6">Scroll</p>
    </section>
  );
}
