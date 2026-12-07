"use client";
/** Demos ke common tukde */
export const panel = "rounded-2xl border border-white/10 bg-white/[.04]";
export const chip = "rounded-full border border-white/20 px-3.5 py-2 text-sm transition hover:border-signal hover:bg-signal/15 disabled:opacity-40";
export const primary = "display rounded-full bg-signal px-5 py-3 text-ink transition hover:bg-white disabled:opacity-40";
export const input = "w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm outline-none focus:border-signal";

/** "Yeh kaise kaam karta hai": abhi kaunsa step chal raha hai woh jalta hai. */
export function Pipeline({ steps, active }: { steps: { name: string; what: string }[]; active: number }) {
  return (
    <ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
      {steps.map((s, i) => (
        <li key={s.name} aria-current={i === active ? "step" : undefined}
          className={`rounded-xl border p-3 transition duration-300 ${i === active ? "border-signal bg-signal/15 shadow-[0_0_24px_rgb(255_255_255/.3)]" : "border-white/10"}`}>
          <p className="display flex items-center gap-2 text-sm"><span className={`size-2 rounded-full ${i === active ? "animate-pulse bg-signal" : "bg-white/25"}`} />{s.name}</p>
          <p className="mt-1 text-xs text-white/60">{s.what}</p>
        </li>
      ))}
    </ol>
  );
}
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
