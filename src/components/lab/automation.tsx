"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Play } from "lucide-react";
import { Pipeline, input, panel, primary, wait } from "./ui";

const all = [
  { id: "crm", name: "Save in CRM", log: (n: string) => `Lead "${n}" created with status New` },
  { id: "wa", name: "Send WhatsApp", log: (n: string) => `Message ready: "Hi ${n}, thanks for your enquiry. When can we call you?"` },
  { id: "team", name: "Alert sales team", log: (n: string) => `Team notified: follow up with ${n} today` },
  { id: "mail", name: "Send email", log: (n: string) => `Welcome email queued for ${n}` },
  { id: "report", name: "Update report", log: () => "Daily lead count increased by 1" },
];

export default function Automation() {
  const [on, setOn] = useState<string[]>(["crm", "wa", "team", "report"]);
  const [name, setName] = useState("Priya");
  const [at, setAt] = useState(-1);
  const [done, setDone] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const flow = all.filter((a) => on.includes(a.id));
  const running = at >= 0;

  async function run() {
    const n = name.trim() || "Visitor";
    setLog([`Form submitted by ${n}`]); setDone(0);
    for (let i = 0; i < flow.length; i++) {
      setAt(i); await wait(850); if (!alive.current) return;
      setLog((l) => [...l, flow[i].log(n)]); setDone(i + 1);
    }
    setAt(-1);
  }

  return (
    <div>
      <p className="text-sm text-white/60">Switch steps on or off, type a lead name, then run the workflow.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {all.map((a) => (
          <button key={a.id} disabled={running} aria-pressed={on.includes(a.id)} onClick={() => { setOn(on.includes(a.id) ? on.filter((x) => x !== a.id) : [...on, a.id]); setDone(0); setLog([]); }}
            className={`rounded-full border px-4 py-2 text-sm transition ${on.includes(a.id) ? "border-signal bg-white text-ink" : "border-white/25"}`}>{a.name}</button>
        ))}
      </div>
      <div className="mt-4 flex max-w-md gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} aria-label="Lead name" className={input} />
        <button onClick={run} disabled={running || !flow.length} className={`${primary} flex shrink-0 items-center gap-2`}><Play className="size-4" />Run</button>
      </div>
      <ol className="mt-6 flex flex-col items-stretch gap-0 lg:flex-row lg:items-center">
        {[{ id: "form", name: "New form lead" }, ...flow].map((s, i) => {
          const finished = i === 0 ? log.length > 0 : done >= i;
          const current = i > 0 && at === i - 1;
          return (
            <li key={s.id} className="contents">
              {i > 0 && <span aria-hidden className={`mx-auto h-5 w-0.5 lg:h-0.5 lg:w-auto lg:min-w-3 lg:flex-1 ${finished || current ? "bg-signal" : "bg-white/15"}`} />}
              <div className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-center text-sm transition ${current ? "scale-105 border-signal bg-signal/20 shadow-[0_0_28px_rgb(255_255_255/.4)]" : finished ? "border-signal bg-signal/10" : "border-white/15"}`}>
                {finished && <Check className="size-4 shrink-0 text-signal" />}{s.name}
              </div>
            </li>
          );
        })}
      </ol>
      <div className={`${panel} mt-5 min-h-44 p-4 font-mono text-xs leading-6`} role="log">
        {log.length ? log.map((l, i) => <p key={i} className="animate-[rise_.3s_both]"><span className="text-signal">›</span> {l}</p>) : <p className="text-white/50">The run log appears here.</p>}
      </div>
      <Pipeline active={running ? (at === 0 ? 1 : 2) : done ? 3 : 0} steps={[{ name: "Trigger", what: "Something happens, like a form" }, { name: "Rules", what: "Checks which steps apply" }, { name: "Actions", what: "Each tool does its job" }, { name: "Log", what: "Everything is recorded" }]} />
    </div>
  );
}
