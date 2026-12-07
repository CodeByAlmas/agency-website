"use client";
import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";

/** Lenis ko GSAP ticker se chalata hai taaki pinned/scrubbed sections jitter na karein. */
function Sync() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    if (reducedMotion()) lenis.options.lerp = 1;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => { lenis.off("scroll", ScrollTrigger.update); gsap.ticker.remove(raf); };
  }, [lenis]);
  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root autoRaf={false} options={{ syncTouch: false, anchors: true }}>
      <Sync />
      {children}
    </ReactLenis>
  );
}
