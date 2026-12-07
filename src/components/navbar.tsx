"use client";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/config/site";
import { pill, Knob } from "./pill";
import { travel } from "./transition";
import { openInquiry } from "./inquiry-modal";

const links = [
  ["Home", "#top"], ["Live demos", "#lab"], ["Work", "#work"], ["Showreel", "#reels"], ["Services", "#services"], ["How it works", "#process"], ["Build your box", "#box"], ["Questions", "#faq"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const lenis = useLenis();

  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .fromTo("[data-panel]", { autoAlpha: 0, scale: 0.2, transformOrigin: "100% 0%" }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.inOut" })
      .fromTo("[data-item]", { x: 40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.05, duration: 0.4, ease: "power3.out" }, "-=0.15");
  }, { scope: root });

  useEffect(() => {
    if (open) tl.current?.timeScale(1).play(); else tl.current?.timeScale(1.6).reverse();
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const down = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", down);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("pointerdown", down); };
  }, [open]);

  return (
    <header ref={root} className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between p-4 md:p-6">
      <a href="#top" className="display pointer-events-auto rounded-full bg-paper/85 px-3 py-2 text-xl backdrop-blur md:text-2xl">{site.name.toLowerCase()}</a>
      <div className="pointer-events-auto flex gap-2">
        <button onClick={() => openInquiry()} className={`${pill("light")} max-sm:hidden`}>Chat with us<Knob icon="chat" /></button>
        <button onClick={() => setOpen(!open)} aria-expanded={open} className={`${pill("dark")} relative z-10`}>
          {open ? "Close" : "Menu"}
          <i className={`flex size-9 items-center justify-center gap-1 rounded-full transition-transform duration-500 ${open ? "rotate-90" : ""}`}><b className="size-1 rounded-full bg-white" /><b className="size-1 rounded-full bg-white" /></i>
        </button>
        <nav data-panel inert={!open} className="invisible absolute right-4 top-4 w-[min(92vw,24rem)] max-h-[calc(100svh-2rem)] overflow-y-auto rounded-[28px] bg-ink p-5 pt-20 text-white md:right-6 md:top-6">
          <ul>
            {links.map(([name, href]) => (
              <li key={href} data-item>
                <a href={href} onClick={(e) => { e.preventDefault(); lenis?.start(); setOpen(false); travel(href); }}
                  className="display group flex items-center justify-between border-t border-white/15 py-3 text-2xl md:text-3xl transition-[padding] hover:pl-3">
                  {name}<span aria-hidden className="text-signal opacity-0 transition group-hover:rotate-90 group-hover:opacity-100">✳</span>
                </a>
              </li>
            ))}
          </ul>
          <button data-item onClick={() => { setOpen(false); openInquiry(); }} className={`${pill("signal")} mt-4`}>Start a project<Knob /></button>
        </nav>
      </div>
    </header>
  );
}
