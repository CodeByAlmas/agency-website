"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { reducedMotion } from "@/lib/gsap";
import { useCases } from "@/config/content";
import SplitHeading from "./split-heading";
import { openInquiry } from "./inquiry-modal";
import { useInView } from "./use-in-view";
import Floaters from "./floaters";

/** Kaam chuno, dekho woh apne aap kaise chalega. */
const styles = ["", "font-mono italic tracking-tighter", "uppercase", ""];

export default function Choose() {
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, inView] = useInView<HTMLElement>("-20%");
  const u = useCases[pick];

  // Jab tak visitor khud na chune, list apne aap ghoomti hai
  useEffect(() => {
    if (!inView || reducedMotion()) return;
    const id = setInterval(() => setStep((s) => {
      if (s < u.steps.length) return s + 1;
      if (!auto) return 0;
      setPick((p) => (p + 1) % useCases.length);
      return 0;
    }), 900);
    return () => clearInterval(id);
  }, [inView, auto, pick, u.steps.length]);

  const choose = (i: number) => { setAuto(false); setPick(i); setStep(0); };

  return (
    <section ref={ref} className="grid-dark relative overflow-hidden bg-ink px-5 py-28 text-white md:px-10"><Floaters set={2} />
      <div className="relative mx-auto max-w-7xl">
        <SplitHeading className="text-center text-3xl md:text-6xl">What should we take off your plate?</SplitHeading>
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <ul className="min-w-0">
            {useCases.map((c, i) => (
              <li key={c.name}>
                <button aria-pressed={i === pick} onClick={() => choose(i)} onPointerEnter={(e) => e.pointerType === "mouse" && i !== pick && choose(i)}
                  className={`group display flex w-full items-center gap-3 py-1.5 text-left text-[clamp(1.7rem,4.4vw,3.8rem)] leading-tight transition-all duration-300 ${styles[i % styles.length]} ${i === pick ? "text-white" : "text-white/25 hover:text-white/60"}`}>
                  <span aria-hidden className={`h-[.16em] shrink-0 rounded bg-signal transition-all duration-500 ${i === pick ? "w-[.9em]" : "w-0"}`} />{c.name}
                </button>
              </li>
            ))}
          </ul>
          <div key={u.name} className="animate-[rise_.4s_both] rounded-[32px] border border-white/15 bg-[#111111] p-6  md:p-8" aria-live={auto ? "off" : "polite"}>
            <p className="font-mono text-xs text-signal">handled by {u.service}</p>
            <h3 className="display mt-2 text-3xl">{u.name}</h3>
            <ol className="mt-6">
              {u.steps.map((s, i) => {
                const done = i < step;
                return (
                  <li key={s} className="relative flex items-center gap-4 pb-6 last:pb-0">
                    {i < u.steps.length - 1 && <span aria-hidden className={`absolute left-5 top-10 h-6 w-0.5 transition-colors duration-500 ${done ? "bg-signal" : "bg-white/15"}`} />}
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${done ? "border-signal bg-signal text-ink" : i === step ? "animate-pulse border-signal" : "border-white/20"}`}>{done ? <Check className="size-5" /> : i + 1}</span>
                    <span className={`transition-colors ${done || i === step ? "text-white" : "text-white/45"}`}>{s}</span>
                  </li>
                );
              })}
            </ol>
            <button onClick={() => openInquiry(u.service)} className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-signal py-3.5 font-medium text-ink hover:bg-white">Take this off my plate<ArrowRight className="size-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
