"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { services } from "@/config/content";
import SplitHeading from "./split-heading";
import Scene from "./scene";
import { useInView } from "./use-in-view";
import { openInquiry } from "./inquiry-modal";
import { openLab } from "./lab/lab";
import { AgentIcon, AutomationIcon, CallingIcon, CreativeIcon, CrmIcon, ErpIcon, MarketingIcon, WebIcon } from "./lab/icons";

/** 3D coverflow: beech wala card chalta hua preview dikhata hai. Swipe, arrows ya card par click. */
const icons = { calling: CallingIcon, agent: AgentIcon, automation: AutomationIcon, crm: CrmIcon, erp: ErpIcon, web: WebIcon, marketing: MarketingIcon, creative: CreativeIcon };
const n = services.length;

export default function Shelf() {
  const [at, setAt] = useState(0);
  const [ref, inView] = useInView<HTMLElement>();
  const startX = useRef<number | null>(null);
  const go = (d: number) => setAt((a) => (a + d + n) % n);

  return (
    <section ref={ref} className="grid-dark relative overflow-hidden bg-ink py-28 text-white">
      <div className="px-5 text-center">
        <p className="font-mono text-sm text-signal">pick your next upgrade</p>
        <SplitHeading className="mt-2 text-4xl md:text-7xl">The service shelf</SplitHeading>
        <p className="mt-4 text-white/60">Eight things we build. Swipe or use the arrows, then try one.</p>
      </div>
      <div data-cursor="Drag" role="region" aria-roledescription="carousel" aria-label="Services" tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => { const dx = e.clientX - (startX.current ?? e.clientX); startX.current = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}
        className="relative mt-12 h-[540px] touch-pan-y select-none [perspective:1600px]">
        {services.map((s, i) => {
          let d = i - at;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const on = d === 0, far = Math.abs(d) > 2;
          const Icon = icons[s.id];
          return (
            <article key={s.id} aria-hidden={!on} data-on={on} onClick={() => !on && setAt(i)}
              className={`lab-tab absolute left-1/2 top-0 flex h-full w-[min(84vw,380px)] flex-col overflow-hidden rounded-[32px] border p-6 transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${on ? "border-signal bg-[#111111] shadow-[0_30px_90px_rgb(0_0_0/.8)]" : "cursor-pointer border-white/15 bg-[#111111]"}`}
              style={{ transform: `translateX(calc(-50% + ${d * 68}%)) translateZ(${-Math.abs(d) * 220}px) rotateY(${-d * 32}deg)`, zIndex: 10 - Math.abs(d), opacity: far ? 0 : 1 - Math.abs(d) * 0.3, pointerEvents: far ? "none" : "auto" }}>
              <div className="flex items-center justify-between"><Icon /><span className="font-mono text-xs text-white/40">{i + 1} / {n}</span></div>
              <h3 className="display mt-4 text-3xl">{s.title}</h3>
              <p className="mt-2 text-sm text-white/65">{s.line}</p>
              <div className="relative mt-4 min-h-0 flex-1 overflow-hidden rounded-2xl bg-black/40 [--primary:#ff3b47]" aria-hidden>
                {/* Sirf saamne wala preview chalta hai */}
                {on && inView
                  ? <div className="absolute left-1/2 top-1/2 w-[400px] -translate-x-1/2 -translate-y-1/2 scale-[.68]"><Scene kind={s.id} /></div>
                  : <div className="grid size-full place-items-center text-white/20 [&>svg]:size-24"><Icon /></div>}
              </div>
              <div className="mt-4 flex gap-2">
                <button tabIndex={on ? 0 : -1} disabled={!on} onClick={() => openLab(s.id)} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-signal py-3 text-sm font-medium text-ink hover:bg-white"><Play className="size-4" />Try the demo</button>
                <button tabIndex={on ? 0 : -1} disabled={!on} onClick={() => openInquiry(s.title)} className="rounded-full border border-white/25 px-4 text-sm hover:border-white">Ask about it</button>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-8 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous service" className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-signal hover:text-ink"><ArrowLeft className="size-5" /></button>
        <div className="flex gap-1.5">{services.map((s, i) => <button key={s.id} onClick={() => setAt(i)} aria-label={s.title} aria-current={i === at} className={`h-2 rounded-full transition-all ${i === at ? "w-7 bg-signal" : "w-2 bg-white/25"}`} />)}</div>
        <button onClick={() => go(1)} aria-label="Next service" className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-signal hover:text-ink"><ArrowRight className="size-5" /></button>
      </div>
    </section>
  );
}
