"use client";
import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import Spinner from "./spinner";

const EVENT = "travel";
export const travel = (hash: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: hash }));

export default function Transition() {
  const wrap = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    let tl: gsap.core.Timeline | undefined;
    const go = (e: Event) => {
      const hash = (e as CustomEvent<string>).detail;
      const jump = () => { lenis?.scrollTo(hash, { immediate: true, force: true }); history.replaceState(null, "", hash); ScrollTrigger.update(); };
      if (reducedMotion()) return jump();
      tl?.kill();
      tl = gsap.timeline()
        .set(wrap.current, { autoAlpha: 1 })
        .fromTo(wrap.current, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "power4.inOut" })
        .add(jump)
        .to(wrap.current, { yPercent: -100, duration: 0.6, ease: "power4.inOut" }, "+=0.35")
        .set(wrap.current, { autoAlpha: 0 });
    };
    window.addEventListener(EVENT, go);
    return () => { window.removeEventListener(EVENT, go); tl?.kill(); };
  }, [lenis]);

  return <div ref={wrap} aria-hidden className="invisible fixed inset-0 z-[90] grid place-items-center bg-ink text-white"><Spinner /></div>;
}
