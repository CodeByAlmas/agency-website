"use client";
import { useRef } from "react";
import { Check, Play } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/config/site";
import { reasons } from "@/config/content";
import SplitHeading from "./split-heading";
import Floaters from "./floaters";
import { AgentIcon, CallingIcon, CrmIcon, MarketingIcon, WebIcon } from "./lab/icons";

/** Har reason ka apna chhota animation. Text `reasons` (content.ts) se aata hai, isi order mein. */
function Orbit() {
  return (
    <div className="relative mx-auto size-56 ">
      <span className="absolute inset-6 rounded-full border border-dashed border-white/25" />
      <span className="display absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-[#ff3b47] text-2xl text-white shadow-[0_0_40px_rgb(255_59_71/.5)]">{site.mark}</span>
      <div className="absolute inset-0 animate-[spin-slow_18s_linear_infinite]">
        {[CallingIcon, AgentIcon, CrmIcon, WebIcon, MarketingIcon].map((Icon, i) => (
          <span key={i} className="absolute left-1/2 top-1/2 -ml-6 -mt-6" style={{ transform: `rotate(${i * 72}deg) translateY(-88px) rotate(${-i * 72}deg)` }}>
            <span className="grid size-12 animate-[spin-slow_18s_linear_infinite_reverse] place-items-center rounded-xl bg-ink [&>svg]:size-7"><Icon /></span>
          </span>
        ))}
      </div>
    </div>
  );
}
const Doc = () => (
  <div className="mx-auto w-40 rounded-xl bg-white p-4">
    {[100, 80, 92, 60].map((w, i) => <span key={i} className="mb-2.5 block h-2 origin-left animate-[type-line_4s_ease-out_infinite] rounded" style={{ width: `${w}%`, animationDelay: `${i * 0.35}s`, background: ["#38bdf8", "#a78bfa", "#fb923c", "#22c55e"][i] }} />)}
    <span className="ml-auto grid size-8 place-items-center rounded-full bg-[#22c55e] text-white"><Check className="size-5" /></span>
  </div>
);
const Demo = () => (
  <div className="mx-auto w-52 overflow-hidden rounded-xl border border-white/15 bg-black/50">
    <div className="grid h-24 place-items-center"><span className="relative grid size-12 place-items-center rounded-full bg-[#ff3b47] text-white"><span className="absolute inset-0 animate-ping rounded-full bg-[#ff3b47]/50" /><Play className="relative size-5" /></span></div>
    <span className="block h-1.5 origin-left animate-[type-line_3.5s_linear_infinite] bg-[#ff3b47]" />
  </div>
);
const Langs = () => (
  <div className="relative grid h-28 place-items-center">
    {["नमस्ते", "Hello", "Namaste ji"].map((w, i) => <span key={w} className="display col-start-1 row-start-1 animate-[swap_4.5s_infinite_both] text-4xl" style={{ animationDelay: `${i * 1.5 - 4.5}s`, color: ["#ff3b47", "#0a0a0a", "#2563eb"][i] }}>{w}</span>)}
  </div>
);
const Pulse = () => (
  <svg viewBox="0 0 300 80" className="mx-auto h-24 w-full" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M0 45h60l12-25 16 50 14-40 10 15h60l12-25 16 50 14-40 10 15h76" stroke="#0a0a0a" strokeOpacity=".15" />
    <path d="M0 45h60l12-25 16 50 14-40 10 15h60l12-25 16 50 14-40 10 15h76" stroke="#ff3b47" strokeDasharray="90 310" className="animate-[beat_2.4s_linear_infinite]" />
  </svg>
);

const cards = [
  { Art: Orbit, look: "bg-[#111111] text-white md:col-span-2 md:row-span-2" },
  { Art: Doc, look: "bg-mist text-ink md:col-span-2" },
  { Art: Demo, look: "bg-[#111111] text-white md:col-span-2" },
  { Art: Langs, look: "bg-white text-ink md:col-span-2" },
  { Art: Pulse, look: "bg-white text-ink md:col-span-2" },
];

export default function Why() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-why]", { y: 90, rotateX: -35, autoAlpha: 0, stagger: 0.12, duration: 0.9, ease: "power4.out", scrollTrigger: { trigger: "[data-grid]", start: "top 75%" } });
    });
  }, { scope: root });
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty("--x", `${x * 100}%`);
    e.currentTarget.style.setProperty("--y", `${y * 100}%`);
  };
  return (
    <section ref={root} className="grid-dark relative overflow-hidden bg-ink px-4 py-28 md:px-10"><Floaters set={1} />
      <div className="relative mx-auto max-w-6xl">
        <SplitHeading className="mb-10 text-center text-4xl text-white md:text-7xl">Why work with us</SplitHeading>
        <div data-grid className="grid gap-4 [perspective:1200px] md:grid-cols-6">
          {cards.map(({ Art, look }, i) => reasons[i] && (
            <article key={reasons[i]} data-why onPointerMove={tilt} className={`group relative flex flex-col justify-between gap-6 overflow-hidden rounded-[28px] border border-white/10 p-6 ${look}`}>
              <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: "radial-gradient(220px at var(--x,50%) var(--y,50%), rgb(255 255 255/.16), transparent)" }} />
              <div className="flex flex-1 flex-col justify-center" aria-hidden><Art /></div>
              <h3 className={`display text-2xl ${i === 0 ? "md:text-5xl" : "md:text-3xl"}`}>{reasons[i]}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
