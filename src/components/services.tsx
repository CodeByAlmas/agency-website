"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { groups } from "@/config/content";
import Statement from "./statement";
import { openInquiry } from "./inquiry-modal";
import Floaters from "./floaters";
import { serviceArt } from "./service-art";

const shades = ["bg-ink", "bg-[#1f1f1f]", "bg-[#383838]", "bg-[#505050]"];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack]");
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.firstElementChild, { scale: 0.9 + i * 0.025, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 90px", scrub: true } });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="services" className="relative px-4 pb-24 md:px-10"><Floaters tone="light" set={0} />
      <div className="mx-auto max-w-7xl">
        <Statement label="Services" text="We are a technology agency that builds the agent, the software and the marketing around it." />
        {groups.map((g, i) => (
          <div key={g.title[0]} data-stack className="mb-5 [@media(min-height:640px)]:sticky" style={{ top: 90 + i * 14 }}>
            <article className={`grid origin-top items-center gap-8 rounded-[32px] p-7 text-white md:grid-cols-[1.1fr_.9fr] md:p-14 [@media(min-height:640px)]:min-h-[460px] ${shades[i]}`}>
              <div>
              <h3 className="display text-4xl md:text-7xl">{g.title[0]}<span className="block text-white/55">{g.title[1]}</span></h3>
              <ul className="mt-8 flex flex-wrap gap-2">
                {g.tags.map((t) => (
                  <li key={t}><button onClick={() => openInquiry(t)} className="rounded-full bg-white/10 px-4 py-2 text-sm transition hover:-translate-y-1 hover:bg-white hover:text-ink">{t}</button></li>
                ))}
              </ul>
              <p className="mt-8 flex max-w-xl gap-3 md:text-lg"><span aria-hidden className="font-mono text-lg leading-none">{">"}</span>{g.text}</p>
              </div>
              <div className="mx-auto hidden aspect-[4/3] w-full max-w-md md:block">{(() => { const Art = serviceArt[i]; return <Art />; })()}</div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
