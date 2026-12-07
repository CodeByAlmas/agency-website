"use client";
import { useEffect, useRef, useState } from "react";
import { AgentIcon, AutomationIcon, CallingIcon, CreativeIcon, CrmIcon, ErpIcon, MarketingIcon, WebIcon } from "./icons";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { services, type SceneKind } from "@/config/content";
import SplitHeading from "../split-heading";
import { openInquiry } from "../inquiry-modal";
import Calling from "./calling";
import Agent from "./agent";
import Automation from "./automation";
import Crm from "./crm";
import Erp from "./erp";
import Web from "./web";
import Marketing from "./marketing";
import Creative from "./creative";

const demos: Record<SceneKind, { Demo: React.ComponentType; Icon: React.ComponentType; try: string }> = {
  calling: { Demo: Calling, Icon: CallingIcon, try: "Pick a language, press call, then tap, type or speak your reply." },
  agent: { Demo: Agent, Icon: AgentIcon, try: "Ask a question and watch which document it reads." },
  automation: { Demo: Automation, Icon: AutomationIcon, try: "Build a workflow and run it." },
  crm: { Demo: Crm, Icon: CrmIcon, try: "Add a lead and move it to Won." },
  erp: { Demo: Erp, Icon: ErpIcon, try: "Create an invoice and see stock change." },
  web: { Demo: Web, Icon: WebIcon, try: "Type your business name and restyle the site." },
  marketing: { Demo: Marketing, Icon: MarketingIcon, try: "Move the sliders to see how the funnel reacts." },
  creative: { Demo: Creative, Icon: CreativeIcon, try: "Write your offer and download the poster." },
};

const EVENT = "open-lab";
export const openLab = (id: SceneKind) => window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));

export default function Lab() {
  const [id, setId] = useState<SceneKind>("calling");
  const body = useRef<HTMLDivElement>(null);
  const { Demo, try: hint } = demos[id];
  const service = services.find((s) => s.id === id)!;

  useEffect(() => {
    const on = (e: Event) => { setId((e as CustomEvent<SceneKind>).detail); document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" }); };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  // Demo ki height badalti hai, isliye neeche ke scroll animations dobara naapne padte hain
  useEffect(() => {
    if (!reducedMotion()) gsap.fromTo(body.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45 });
    const t = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => clearTimeout(t);
  }, [id]);

  return (
    <section id="lab" className="rounded-[40px] bg-ink px-3 py-20 text-white md:px-8"
      >
      <div className="mx-auto max-w-7xl">
        <p className="flex items-center gap-2 font-mono text-sm text-signal"><span className="size-2 animate-pulse rounded-full bg-signal" />interactive demos</p>
        <SplitHeading className="mt-3 text-5xl uppercase md:text-8xl">Try it yourself</SplitHeading>
        <p className="mt-4 max-w-2xl text-white/70">Use each service before you ask for it. These are simplified demos that run in your browser on sample data; your real system is built around your business.</p>
        {/* py/px: hover par uthne wale tabs kat na jaayein */}
        <div role="tablist" aria-label="Demos" className="no-bar -mx-1 mt-8 flex gap-2.5 overflow-x-auto px-1 py-3 md:grid md:grid-cols-4 md:overflow-visible xl:grid-cols-8">
          {services.map((s) => {
            const { Icon } = demos[s.id];
            const on = s.id === id;
            return (
              <button key={s.id} role="tab" aria-selected={on} onClick={() => setId(s.id)}
                className={`lab-tab relative flex w-32 shrink-0 flex-col items-center gap-3 rounded-2xl border px-2 py-4 text-center text-sm leading-tight transition duration-300 hover:z-10 hover:-translate-y-1.5 md:w-auto ${on ? "border-signal bg-signal text-ink" : "border-white/15 bg-ink hover:border-signal hover:shadow-[0_10px_30px_rgb(255_255_255/.3)]"}`}>
                <Icon />{s.title}
              </button>
            );
          })}
        </div>
        <div role="tabpanel" aria-label={service.title} className="mt-4 rounded-[28px] border border-white/15 bg-[#0e0e0e] p-4 md:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div><h3 className="display text-2xl md:text-3xl">{service.title}</h3><p className="mt-1 text-sm text-signal">{hint}</p></div>
            <button onClick={() => openInquiry(service.title)} className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-signal">I want this for my business</button>
          </div>
          <div ref={body} key={id}><Demo /></div>
        </div>
      </div>
    </section>
  );
}
