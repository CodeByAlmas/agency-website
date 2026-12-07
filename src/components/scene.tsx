import type { SceneKind } from "@/config/content";
import { site } from "@/config/site";

/** Har service ka chhota animated demo. Yeh illustration hai, real client data nahi. */
const panel = "rounded-xl border border-white/10 bg-white/[.06] backdrop-blur-md";
const rise = (i: number) => ({ animation: `rise .6s ${0.2 + i * 0.35}s both` });

function Chat({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-3">
      {lines.map((l, i) => (
        <p key={l} style={rise(i)} className={`${panel} w-fit max-w-[85%] px-4 py-2.5 text-sm ${i % 2 ? "ml-auto !border-primary/50 !bg-primary/20" : ""}`}>{l}</p>
      ))}
    </div>
  );
}

export default function Scene({ kind }: { kind: SceneKind }) {
  switch (kind) {
    case "calling": return (
      <div className="space-y-6">
        <div className="flex h-24 items-center justify-center gap-1">
          {Array.from({ length: 38 }, (_, i) => (
            <span key={i} className="h-full min-w-0 max-w-1.5 flex-1 rounded-full bg-primary" style={{ animation: `wave ${0.7 + (i % 7) * 0.13}s ${-i * 0.09}s ease-in-out infinite` }} />
          ))}
        </div>
        <Chat lines={["Namaste! How can I help you today?", "I want to book a demo tomorrow.", "Done. 11 AM is booked for you."]} />
      </div>
    );
    case "agent": return <Chat lines={["Where is my order?", "It left the warehouse this morning.", "Can I change the address?", "Yes, send me the new one."]} />;
    case "automation": return (
      <svg viewBox="0 0 400 260" className="w-full">
        <path d="M60 130 C130 130 130 50 200 50 S270 130 340 130 M60 130 C130 130 130 210 200 210 S270 130 340 130" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="8 12" style={{ animation: "dash 1.2s linear infinite" }} />
        {([[60, 130, "New lead"], [200, 50, "WhatsApp"], [200, 210, "CRM"], [340, 130, "Report"]] as const).map(([x, y, t]) => (
          <g key={t}><rect x={x - 48} y={y - 22} width="96" height="44" rx="10" fill="#0f0f0f" stroke="rgba(255,255,255,.2)" /><text x={x} y={y + 5} textAnchor="middle" fontSize="13" fill="#fff">{t}</text></g>
        ))}
      </svg>
    );
    case "crm": return (
      <div className="grid grid-cols-3 gap-3">
        {["New", "Follow up", "Won"].map((col, c) => (
          <div key={col} className={`${panel} space-y-2 p-2.5`}>
            <p className="text-xs font-semibold">{col}</p>
            {Array.from({ length: 3 - c }, (_, i) => (
              <div key={i} style={rise(c + i)} className="rounded-lg border-l-2 border-primary bg-black/40 p-2.5">
                <div className="h-1.5 w-3/4 rounded bg-white/50" /><div className="mt-2 h-1.5 w-1/2 rounded bg-white/20" />
              </div>
            ))}
          </div>
        ))}
      </div>
    );
    case "erp": return (
      <div className="grid grid-cols-2 gap-3">
        {["Billing", "Inventory", "Orders", "Accounts"].map((m, i) => (
          <div key={m} style={rise(i)} className={`${panel} p-4`}>
            <p className="text-sm font-semibold">{m}</p>
            <div className="mt-4 space-y-2">{[85, 60, 72].map((w) => <div key={w} className="h-1.5 rounded bg-white/10"><div className="h-full rounded bg-primary" style={{ width: `${(w + i * 11) % 90 + 10}%` }} /></div>)}</div>
          </div>
        ))}
      </div>
    );
    case "web": return (
      <div className={`${panel} overflow-hidden`}>
        <div className="flex gap-1.5 border-b border-white/10 p-3">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-white/30" />)}</div>
        <div className="space-y-3 p-5">
          <div style={rise(0)} className="h-6 w-2/3 rounded bg-white/70" />
          <div style={rise(1)} className="h-2 w-1/2 rounded bg-white/30" />
          <div style={rise(2)} className="h-7 w-24 rounded-full bg-primary" />
          <div style={rise(3)} className="grid grid-cols-3 gap-3 pt-3">{[0, 1, 2].map((i) => <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-primary/60 to-white/5" />)}</div>
        </div>
      </div>
    );
    case "marketing": return (
      <div className={`${panel} p-5`}>
        <p className="mb-4 text-sm font-semibold">Enquiries per week (sample)</p>
        <div className="flex h-48 items-end gap-3">
          {[22, 31, 28, 44, 52, 49, 68, 84].map((h, i) => (
            <div key={i} className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-primary/30 to-primary" style={{ height: `${h}%`, animation: `grow .8s ${i * 0.1}s ease-out both` }} />
          ))}
        </div>
      </div>
    );
    case "creative": return (
      <div className="flex items-center justify-center">
        {["SALE", site.mark, "NEW"].map((t, i) => (
          <div key={t} style={rise(i)} className={`display grid aspect-[3/4] w-1/3 place-items-center rounded-xl border border-white/20 text-3xl ${i === 1 ? "z-10 scale-110 bg-primary" : "bg-[#0f0f0f]"} ${i === 0 ? "-rotate-6" : i === 2 ? "rotate-6" : ""}`}>{t}</div>
        ))}
      </div>
    );
  }
}
