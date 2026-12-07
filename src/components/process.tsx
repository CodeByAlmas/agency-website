"use client";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { process } from "@/config/content";
import SplitHeading from "./split-heading";
import Floaters from "./floaters";

/** Yeh sach mein ek sequence hai, isliye numbering. Har step ke saath ek chhota "log" jo scroll par type hota hai. */
const logs = [
  ["> listen --business", "mapping calls, leads, tools", "ok: pain points found"],
  ["> write blueprint.md", "scope + timeline + price", "ok: signed off in writing"],
  ["> build --demo-weekly", "agent online, CRM linked", "ok: you test, we refine"],
  ["> deploy --train-team", "go live, monitor 24/7", "ok: support running"],
];

export default function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducedMotion()) return;
    gsap.to("[data-rail]", { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: true } });
    gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
      gsap.from(el.querySelectorAll("[data-line]"), { autoAlpha: 0, x: -14, stagger: 0.25, duration: 0.4, scrollTrigger: { trigger: el, start: "top 70%" } });
      gsap.from(el.querySelector("[data-num]"), { yPercent: 40, autoAlpha: 0, duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 80%" } });
      // Number upar se neeche tak rang se bharta hai, scroll ke saath
      gsap.fromTo(el.querySelector("[data-fill]"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "top 25%", scrub: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="process" className="grid-light relative overflow-hidden bg-paper px-5 py-28 md:px-10">
      <Floaters tone="light" set={2} />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,.8fr)_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-sm text-slate">how it works</p>
          <SplitHeading className="mt-3 text-5xl md:text-8xl">Four steps. No surprises.</SplitHeading>
          <p className="mt-6 max-w-sm text-slate">You see the scope, the price and a working demo before you commit to the next step.</p>
        </div>
        <ol data-steps className="relative pl-8 md:pl-14">
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-ink/15" />
          <span data-rail aria-hidden className="absolute bottom-0 left-0 top-0 w-px origin-top scale-y-0 bg-ink" />
          {process.map((s, i) => (
            <li key={s.title} data-step className="relative pb-20 last:pb-0">
              <span aria-hidden className="absolute -left-[37px] top-3 size-3 rounded-full border-2 border-ink bg-paper md:-left-[61px]" />
              <p data-num className="display relative text-[clamp(5rem,14vw,11rem)] leading-[.8]">
                <span className="outline-text">{String(i + 1).padStart(2, "0")}</span>
                <span data-fill aria-hidden className="absolute left-0 top-0 text-ink">{String(i + 1).padStart(2, "0")}</span>
              </p>
              <h3 className="display mt-4 text-3xl md:text-5xl">{s.title}</h3>
              <p className="mt-3 max-w-md text-slate">{s.text}</p>
              <div className="mt-6 max-w-md rounded-xl bg-ink p-4 font-mono text-xs leading-6 text-white" aria-hidden>
                {logs[i].map((l, k) => <p key={l} data-line className={k === 0 ? "text-white" : k === 1 ? "text-white/55" : "text-white/85"}>{l}</p>)}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
