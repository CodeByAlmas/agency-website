"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Apna cursor: chhota dot + peeche chalti ring (difference blend, har background par dikhti hai).
 * Link/button par ring badi hoti hai, `data-cursor="Open"` ho toh label dikhta hai,
 * `.magnet` buttons cursor ki taraf thoda khinchte hain. Touch devices aur iframe par band.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLSpanElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    const d = dot.current!, r = ring.current!, t = tag.current!;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, shown = false, scale = 1, pressed = false, magnet: HTMLElement | null = null;
    root.classList.add("has-cursor");
    // Popover = top layer. Modal dialog khulne par dobara upar laate hain.
    const front = () => { const l = layer.current as (HTMLDivElement & { showPopover?: () => void; hidePopover?: () => void }) | null; try { l?.hidePopover?.(); l?.showPopover?.(); } catch {} };
    front(); addEventListener("cursor-front", front);

    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; look(e.target as Element | null); };
    // Scroll karte waqt mouse hilta nahi, isliye cursor ke neeche ka element dobara dekhte hain
    const rescan = () => { if (shown) look(document.elementFromPoint(x, y)); };
    const look = (el: Element | null) => {
      if (!shown) { shown = true; rx = x; ry = y; gsap.to([d, r], { autoAlpha: 1, duration: 0.3 }); }
      if (el?.tagName === "IFRAME") { root.classList.add("native-cursor"); gsap.to([d, r], { autoAlpha: 0, duration: 0.15 }); return; }
      root.classList.remove("native-cursor");
      if (shown) gsap.to([d, r], { autoAlpha: 1, duration: 0.15, overwrite: "auto" });
      const hit = el?.closest<HTMLElement>("[data-cursor], a, button, summary, [role=tab], label, select, input, textarea");
      const label = hit?.dataset.cursor;
      const field = hit?.matches("input, textarea");
      scale = field ? 0.3 : label ? 3.2 : hit ? 1.9 : 1;
      t.textContent = label ?? "";
      gsap.to(t, { autoAlpha: label ? 1 : 0, scale: label ? 1 : 0.6, duration: 0.25 });
      d.style.opacity = hit && !field ? "0" : "1";
      // Magnet
      const m = el?.closest<HTMLElement>(".magnet") ?? null;
      if (magnet && magnet !== m) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.4)" });
      magnet = m;
      if (m) { const b = m.getBoundingClientRect(); gsap.to(m, { x: (x - b.left - b.width / 2) * 0.22, y: (y - b.top - b.height / 2) * 0.3, duration: 0.3 }); }
    };
    const down = () => { pressed = true; };
    const up = () => { pressed = false; };
    const leave = () => { gsap.to([d, r], { autoAlpha: 0, duration: 0.2 }); shown = false; };
    const tick = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
      d.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      t.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      r.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) scale(${pressed ? scale * 0.8 : scale})`;
    };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", rescan, { passive: true });
    addEventListener("pointerdown", down); addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    gsap.ticker.add(tick);
    return () => {
      removeEventListener("cursor-front", front); removeEventListener("pointermove", move); removeEventListener("scroll", rescan); removeEventListener("pointerdown", down); removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      gsap.ticker.remove(tick); root.classList.remove("has-cursor", "native-cursor");
    };
  }, []);

  return (
    <div ref={layer} popover="manual" aria-hidden className="cursor-layer pointer-events-none fixed left-0 top-0 z-[200]">
      <div ref={ring} className="invisible fixed left-0 top-0 size-9 rounded-full border border-white bg-white/0 mix-blend-difference transition-[background-color] duration-300 [will-change:transform]" />
      <div ref={dot} className="invisible fixed left-0 top-0 size-2 rounded-full bg-white mix-blend-difference [will-change:transform]" />
      <span ref={tag} className="invisible fixed left-0 top-0 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-medium uppercase text-ink [will-change:transform]" />
    </div>
  );
}
