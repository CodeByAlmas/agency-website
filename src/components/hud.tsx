"use client";
import { useEffect, useRef } from "react";

/** Hero ka techy layer: grid jo cursor ke paas roshan hota hai, aur status readout. */
export default function Hud() {
  const spot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      spot.current?.style.setProperty("--x", `${e.clientX}px`);
      spot.current?.style.setProperty("--y", `${e.clientY + window.scrollY}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  const grid = (c: string) => ({ backgroundImage: `linear-gradient(${c} 1px,transparent 1px),linear-gradient(90deg,${c} 1px,transparent 1px)`, backgroundSize: "46px 46px" });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <svg viewBox="-100 -100 200 200" className="absolute left-1/2 top-[40%] w-[min(120vw,105vh)] -translate-x-1/2 -translate-y-1/2 md:left-[56%] md:top-1/2">
        <circle r="78" fill="none" stroke="#ff3b47" strokeOpacity=".35" strokeWidth=".3" strokeDasharray="1 3" className="animate-[spin-slow_60s_linear_infinite]" />
        <circle r="92" fill="none" stroke="#ff3b47" strokeOpacity=".9" strokeWidth=".6" strokeDasharray="50 530" className="animate-[spin-slow_14s_linear_infinite]" />
      </svg>
    </div>
  );
}
