"use client";
import { useState } from "react";
import { input, panel } from "./ui";

/** SIRF EXAMPLE assumptions hain, kisi result ka vaada nahi. Visitor inhe khud badal sakta hai. */
export default function Marketing() {
  const [budget, setBudget] = useState(30000);
  const [cpm, setCpm] = useState(150);
  const [ctr, setCtr] = useState(1.2);
  const [conv, setConv] = useState(4);
  const reach = (budget / cpm) * 1000;
  const clicks = reach * (ctr / 100);
  const leads = clicks * (conv / 100);
  const n = (v: number) => Math.round(v).toLocaleString("en-IN");
  const slider = (label: string, value: number, set: (v: number) => void, min: number, max: number, step: number, show: string) => (
    <label className="block text-sm">
      <span className="flex justify-between">{label}<b className="font-mono text-signal">{show}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-[#ff3b47]" />
    </label>
  );
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className={`${panel} space-y-5 p-5`}>
        {slider("Monthly ad budget", budget, setBudget, 5000, 200000, 5000, `₹${n(budget)}`)}
        {slider("Cost per 1,000 views", cpm, setCpm, 50, 500, 10, `₹${cpm}`)}
        {slider("People who click", ctr, setCtr, 0.2, 5, 0.1, `${ctr.toFixed(1)}%`)}
        {slider("Clicks that enquire", conv, setConv, 0.5, 15, 0.5, `${conv}%`)}
        <p className={`${input} text-xs text-white/60`}>This is a calculator on example numbers, not a forecast or a promise. Real results depend on your market, offer and creatives.</p>
      </div>
      <div className={`${panel} flex flex-col justify-center gap-5 p-5`} aria-live="polite">
        {[["Views", reach, 100, "bg-white/15"], ["Clicks", clicks, 62, "bg-white/30"], ["Enquiries", leads, 34, "bg-signal"]].map(([k, v, w, c]) => (
          <div key={k as string} className="mx-auto w-full text-center">
            <div className={`mx-auto rounded-xl py-4 ${c}`} style={{ width: `${w}%`, minWidth: "9rem" }}><p className="display text-3xl">{n(v as number)}</p><p className="text-xs">{k as string}</p></div>
          </div>
        ))}
        <p className="text-center font-mono text-sm">Cost per enquiry: <span className="text-signal">₹{leads >= 1 ? n(budget / leads) : "-"}</span></p>
      </div>
    </div>
  );
}
