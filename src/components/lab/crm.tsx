"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { input, panel, primary } from "./ui";

const stages = ["New", "Contacted", "Proposal", "Won"];
type Lead = { id: number; name: string; value: number; stage: number };
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function Crm() {
  const [leads, setLeads] = useState<Lead[]>([
    { id: 1, name: "Sharma Traders", value: 45000, stage: 0 }, { id: 2, name: "City Clinic", value: 80000, stage: 0 },
    { id: 3, name: "Nova Realty", value: 120000, stage: 1 }, { id: 4, name: "Green Mart", value: 60000, stage: 2 },
  ]);
  const move = (id: number, stage: number) => setLeads((l) => l.map((x) => (x.id === id ? { ...x, stage: Math.max(0, Math.min(3, stage)) } : x)));
  const sum = (f: (l: Lead) => boolean) => leads.filter(f).reduce((a, l) => a + l.value, 0);

  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {[["Open pipeline", rupees(sum((l) => l.stage < 3))], ["Won", rupees(sum((l) => l.stage === 3))], ["Leads", String(leads.length)]].map(([k, v]) => (
          <div key={k} className={`${panel} p-3 md:p-4`}><p className="text-xs text-white/50">{k}</p><p className="display mt-1 text-lg md:text-3xl">{v}</p></div>
        ))}
      </div>
      <form className="mt-4 flex flex-wrap gap-2" onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const name = String(f.get("name")).trim();
        if (!name) return;
        setLeads((l) => [...l, { id: Date.now(), name, value: Math.max(0, Number(f.get("value")) || 0), stage: 0 }]);
        e.currentTarget.reset();
      }}>
        <input name="name" required maxLength={30} placeholder="Customer name" aria-label="Customer name" className={`${input} !w-auto flex-1`} />
        <input name="value" type="number" min={0} placeholder="Deal value ₹" aria-label="Deal value" className={`${input} !w-36`} />
        <button className={primary}>Add lead</button>
      </form>
      <p className="mt-3 text-xs text-white/50">Drag a card to another column, or use its arrows. Sample data.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s, i) => (
          <div key={s} onDragOver={(e) => e.preventDefault()} onDrop={(e) => move(Number(e.dataTransfer.getData("text")), i)} className={`${panel} min-h-56 space-y-2 p-3`}>
            <p className="display flex justify-between">{s}<span className="text-white/40">{leads.filter((l) => l.stage === i).length}</span></p>
            {leads.filter((l) => l.stage === i).map((l) => (
              <div key={l.id} draggable onDragStart={(e) => e.dataTransfer.setData("text", String(l.id))} className={`cursor-grab animate-[rise_.3s_both] rounded-xl border-l-4 bg-black/50 p-3 text-sm ${i === 3 ? "border-signal" : "border-signal"}`}>
                <p className="font-medium">{l.name}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-white/60">
                  {rupees(l.value)}
                  <span className="flex gap-1">
                    <button aria-label={`Move ${l.name} back`} disabled={i === 0} onClick={() => move(l.id, i - 1)} className="rounded bg-white/10 p-1 disabled:opacity-30"><ChevronLeft className="size-3.5" /></button>
                    <button aria-label={`Move ${l.name} forward`} disabled={i === 3} onClick={() => move(l.id, i + 1)} className="rounded bg-white/10 p-1 disabled:opacity-30"><ChevronRight className="size-3.5" /></button>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
