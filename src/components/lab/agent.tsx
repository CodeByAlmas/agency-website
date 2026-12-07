"use client";
import { useEffect, useRef, useState } from "react";
import { Pipeline, chip, input, panel, primary, wait } from "./ui";

/** Sample dukaan ka knowledge base. Assistant sirf isi se jawab deta hai. */
const docs = [
  { name: "shipping.md", text: "Orders ship in 1 to 2 working days. Delivery takes 3 to 5 days.", keys: ["ship", "deliver", "kab", "डिलीवरी", "how long"] },
  { name: "returns.md", text: "Unused items can be returned within 7 days. Refunds reach you in 5 working days.", keys: ["return", "refund", "wapas", "replace", "वापस"] },
  { name: "payments.md", text: "We accept UPI, cards, net banking and cash on delivery.", keys: ["pay", "upi", "card", "cod", "cash", "भुगतान"] },
  { name: "orders-table", text: "Order #1042 is out for delivery and should arrive today.", keys: ["1042", "track", "my order", "order status", "where is", "kahan"] },
];
const steps = [
  { name: "Read question", what: "The model reads what you typed" },
  { name: "Search", what: "Looks through the business documents" },
  { name: "Check source", what: "Keeps only what the document says" },
  { name: "Reply", what: "Answers, or hands over to a person" },
];
type Msg = { you?: boolean; text: string; source?: string };

export default function Agent() {
  const [msgs, setMsgs] = useState<Msg[]>([{ text: "Hi! I am the assistant of a sample online store. Ask me about delivery, returns, payment or order 1042." }]);
  const [step, setStep] = useState(-1);
  const [hit, setHit] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" }); }, [msgs]);

  async function ask(q: string) {
    if (!q.trim() || step >= 0) return;
    setHit(""); setMsgs((m) => [...m, { you: true, text: q }]);
    const t = q.toLowerCase();
    const found = [...docs].reverse().find((d) => d.keys.some((k) => t.includes(k)));
    for (let i = 0; i < 3; i++) { setStep(i); if (i === 1) setHit(found?.name ?? ""); await wait(500); if (!alive.current) return; }
    setStep(3);
    setMsgs((m) => [...m, found ? { text: found.text, source: found.name } : { text: "I could not find that in the store documents, so I would pass this chat to a team member." }]);
    await wait(500);
    if (alive.current) setStep(-1);
  }

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <div className={`${panel} flex h-[440px] min-w-0 flex-col p-4`}>
          <div ref={log} data-lenis-prevent role="log" className="flex-1 space-y-3 overflow-y-auto">
            {msgs.map((m, i) => (
              <div key={i} className={`w-fit max-w-[85%] animate-[rise_.3s_both] rounded-2xl px-4 py-2.5 text-sm ${m.you ? "ml-auto bg-signal text-ink" : "bg-white/10"}`}>
                {m.text}{m.source && <span className="mt-1.5 block font-mono text-[11px] text-signal">Source: {m.source}</span>}
              </div>
            ))}
            {step >= 0 && step < 3 && <p className="animate-pulse text-sm text-white/50">Working…</p>}
          </div>
          <div className="flex flex-wrap gap-2 py-3">{["Where is order 1042?", "Can I return it?", "Do you take UPI?", "Delivery kab hogi?"].map((q) => <button key={q} className={chip} disabled={step >= 0} onClick={() => ask(q)}>{q}</button>)}</div>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; if (step < 0) { ask(new FormData(f).get("q") as string); f.reset(); } }}>
            <input name="q" className={input} placeholder="Ask your own question" aria-label="Your question" /><button className={primary}>Ask</button>
          </form>
        </div>
        <div className={`${panel} space-y-2 p-4`}>
          <p className="display">Knowledge the agent can read</p>
          {docs.map((d) => (
            <div key={d.name} className={`rounded-xl border p-3 text-xs transition ${hit === d.name ? "border-signal bg-signal/15" : "border-white/10"}`}>
              <p className="font-mono text-signal">{d.name}</p><p className="mt-1 text-white/60">{d.text}</p>
            </div>
          ))}
        </div>
      </div>
      <Pipeline steps={steps} active={step} />
    </div>
  );
}
