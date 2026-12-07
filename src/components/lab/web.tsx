"use client";
import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { input, panel } from "./ui";

const colors = ["#ff3b47", "#2f5bff", "#0f9d76", "#f238e8", "#ff9d1f"];
const kinds = {
  Restaurant: { head: "Fresh food, hot at your door", cta: "Order now", blocks: ["Menu", "Offers", "Book a table"] },
  Clinic: { head: "Care that is on time", cta: "Book appointment", blocks: ["Doctors", "Services", "Timings"] },
  Store: { head: "New arrivals are here", cta: "Shop now", blocks: ["Bestsellers", "Categories", "Track order"] },
  Gym: { head: "Stronger starts today", cta: "Join a trial", blocks: ["Plans", "Trainers", "Classes"] },
};

export default function Web() {
  const [name, setName] = useState("Your Brand");
  const [kind, setKind] = useState<keyof typeof kinds>("Restaurant");
  const [color, setColor] = useState(colors[0]);
  const [dark, setDark] = useState(false);
  const [mobile, setMobile] = useState(false);
  const k = kinds[kind];
  const toggle = (on: boolean) => `grid size-10 place-items-center rounded-lg ${on ? "bg-white text-ink" : "bg-white/10"}`;

  return (
    <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
      <div className={`${panel} space-y-4 p-4 text-sm`}>
        <label className="block">Business name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={22} className={`${input} mt-1.5`} /></label>
        <label className="block">Business type<select value={kind} onChange={(e) => setKind(e.target.value as keyof typeof kinds)} className={`${input} mt-1.5`}>{Object.keys(kinds).map((x) => <option key={x}>{x}</option>)}</select></label>
        <div>Brand colour<div className="mt-2 flex gap-2">{colors.map((c) => <button key={c} aria-label={`Colour ${c}`} aria-pressed={c === color} onClick={() => setColor(c)} style={{ background: c }} className={`size-8 rounded-full ${c === color ? "ring-2 ring-white ring-offset-2 ring-offset-ink" : ""}`} />)}</div></div>
        <label className="flex items-center gap-2"><input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} />Dark theme</label>
        <div className="flex gap-2">
          <button aria-label="Desktop preview" aria-pressed={!mobile} onClick={() => setMobile(false)} className={toggle(!mobile)}><Monitor className="size-5" /></button>
          <button aria-label="Mobile preview" aria-pressed={mobile} onClick={() => setMobile(true)} className={toggle(mobile)}><Smartphone className="size-5" /></button>
        </div>
      </div>
      <div className="min-w-0">
        <div className={`mx-auto overflow-hidden rounded-2xl border-4 border-[#2a313b] transition-all duration-500 ${mobile ? "max-w-[270px] rounded-[32px]" : "max-w-full"} ${dark ? "bg-[#111418] text-white" : "bg-white text-ink"}`}>
          <div className="flex items-center justify-between px-4 py-3"><b className="display">{name || "Your Brand"}</b><span className="rounded-full px-3 py-1 text-xs text-white" style={{ background: color }}>Contact</span></div>
          <div className="px-5 py-10 text-white transition-colors duration-500" style={{ background: `linear-gradient(135deg, ${color}, #0a0d11)` }}>
            <p className={`display ${mobile ? "text-2xl" : "text-4xl"}`}>{k.head}</p>
            <p className="mt-5 inline-block rounded-full bg-white px-4 py-2 text-sm font-medium text-ink">{k.cta}</p>
          </div>
          <div className={`grid gap-3 p-4 ${mobile ? "grid-cols-1" : "grid-cols-3"}`}>
            {k.blocks.map((b) => <div key={b} className={`rounded-xl p-4 ${dark ? "bg-white/10" : "bg-mist"}`}><span className="block size-6 rounded-lg" style={{ background: color }} /><p className="mt-6 text-sm font-medium">{b}</p></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
