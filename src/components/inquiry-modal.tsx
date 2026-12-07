"use client";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { services } from "@/config/content";
import { site } from "@/config/site";
import { inquirySchema } from "@/lib/inquiry";
import { makeItRain } from "./rain";

const EVENT = "open-inquiry";
export const openInquiry = (service = "") => window.dispatchEvent(new CustomEvent(EVENT, { detail: service }));

const budgets = ["Under ₹25k", "₹25k to ₹1L", "₹1L to ₹5L", "Above ₹5L", "Not sure yet"];
const timelines = ["As soon as possible", "Within a month", "1 to 3 months", "Just exploring"];
const titles = ["What should we build?", "Tell us about it", "Where do we reach you?"];
const empty = { name: "", email: "", phone: "", message: "", website: "", budget: "", timeline: "" };

export default function InquiryModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [data, setData] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [failure, setFailure] = useState("");
  const lenis = useLenis();

  useEffect(() => {
    const onOpen = (e: Event) => {
      const s = (e as CustomEvent<string>).detail;
      const chosen = s ? s.split(", ").filter((x) => services.some((v) => v.title === x)) : [];
      if (chosen.length) setPicked(chosen);
      setStep(0); setStatus("idle"); setErrors({}); setFailure(""); setOpen(true);
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    window.dispatchEvent(new Event("cursor-front"));
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => { lenis?.start(); document.documentElement.style.overflow = ""; };
  }, [open, lenis]);

  useGSAP(() => {
    if (!open || reducedMotion()) return;
    gsap.fromTo("[data-sheet]", { y: 80, scale: 0.94, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.6, ease: "power4.out" });
  }, { dependencies: [open], scope: dialog });
  useGSAP(() => {
    if (!open || reducedMotion()) return;
    gsap.fromTo("[data-step] > *", { x: 40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.06, duration: 0.4, ease: "power3.out", overwrite: true });
  }, { dependencies: [step, status === "sent"], scope: dialog });

  const close = () => {
    const done = () => { dialog.current?.close(); setOpen(false); if (status === "sent") { setData(empty); setPicked([]); } };
    if (reducedMotion()) return done();
    gsap.to("[data-sheet]", { y: 60, autoAlpha: 0, duration: 0.3, ease: "power2.in", onComplete: done });
  };

  const set = (k: keyof typeof empty, v: string) => setData((d) => ({ ...d, [k]: v }));

  async function next(e: React.FormEvent) {
    e.preventDefault();
    setFailure("");
    const all = { ...data, service: picked.join(", ") };
    const check = inquirySchema.safeParse(all);
    const found = check.success ? {} : Object.fromEntries(check.error.issues.map((i) => [String(i.path[0]), i.message]));
    if (step === 0) { setErrors({}); return setStep(1); }
    if (step === 1) {
      setErrors(found.message ? { message: found.message } : {});
      if (!found.message) setStep(2);
      return;
    }
    setErrors(found);
    if (!check.success) { if (found.message) setStep(1); return; }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(check.data) });
      if (res.ok) { makeItRain(); return setStatus("sent"); }
      const body = await res.json().catch(() => ({}));
      setFailure(body.error ?? "Your message was not sent. Please try again.");
    } catch {
      setFailure("Your message was not sent. Check your internet connection and try again.");
    }
    setStatus("idle");
  }

  const field = "mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base outline-none transition focus:border-signal focus:bg-signal/5";
  const error = (k: string) => errors[k] && <span role="alert" className="mt-1.5 block text-sm text-signal">{errors[k]}</span>;
  const input = (k: "name" | "email" | "phone", label: string, type: string, autoComplete: string) => (
    <label className="block text-sm text-white/70">{label}
      <input name={k} type={type} autoComplete={autoComplete} value={data[k]} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errors[k]} className={field} />
      {error(k)}
    </label>
  );
  const choices = (k: "budget" | "timeline", label: string, list: string[]) => (
    <fieldset>
      <legend className="mb-2 text-sm text-white/70">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {list.map((o) => <button type="button" key={o} aria-pressed={data[k] === o} onClick={() => set(k, data[k] === o ? "" : o)} className={`rounded-full border px-4 py-2 text-sm transition ${data[k] === o ? "border-signal bg-white text-ink" : "border-white/20 hover:border-signal"}`}>{o}</button>)}
      </div>
    </fieldset>
  );
  const ticket = [["Services", picked.join(", ")], ["Budget", data.budget], ["Timeline", data.timeline], ["Name", data.name], ["Email", data.email]];

  return (
    <dialog ref={dialog} onCancel={(e) => { e.preventDefault(); close(); }} aria-label="Project enquiry" data-lenis-prevent
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent p-0 text-white backdrop:bg-ink/80 backdrop:backdrop-blur-md">
      {open && (
        <div className="grid min-h-full place-items-center p-2 md:p-6">
          <div data-sheet className="grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/15 bg-[#0b0b0b] shadow-[0_0_120px_rgb(255_255_255/.25)] lg:grid-cols-[300px_1fr]">
            <aside className="hidden flex-col justify-between bg-signal p-7 text-ink lg:flex">
              <div>
                <p className="display text-xl">{site.name}</p>
                <p className="display mt-8 text-4xl">Your project ticket</p>
              </div>
              <dl className="mt-8 space-y-3 rounded-2xl bg-ink p-4 font-mono text-xs text-white">
                {ticket.map(([k, v]) => <div key={k} className="border-b border-dashed border-white/20 pb-2 last:border-0"><dt className="text-white/50">{k}</dt><dd className="mt-1 break-words text-signal">{v || "-"}</dd></div>)}
              </dl>
              <p className="mt-6 text-sm">{site.email || "Fill the form and we will reply by email."}{site.phone && <><br />{site.phone}</>}</p>
            </aside>

            <div className="min-w-0 p-5 md:p-9">
              <div className="flex items-center gap-4">
                <div className="flex flex-1 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-label="Form progress">
                  {[0, 1, 2].map((i) => <span key={i} className="h-1.5 flex-1 overflow-hidden rounded bg-white/10"><span className={`block h-full origin-left bg-signal transition-transform duration-500 ${i <= step || status === "sent" ? "scale-x-100" : "scale-x-0"}`} /></span>)}
                </div>
                <button onClick={close} aria-label="Close form" className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:rotate-90 hover:bg-signal"><X className="size-5" /></button>
              </div>

              {status === "sent" ? (
                <div data-step className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid size-20 place-items-center rounded-full bg-white text-ink"><Check className="size-10" /></span>
                  <p className="display mt-6 text-4xl">Message sent</p>
                  <p className="mt-3 text-white/60">Thank you. We will reply to {data.email}.</p>
                  <button onClick={close} className="display mt-8 rounded-full bg-white px-7 py-3 text-ink">Done</button>
                </div>
              ) : (
                <form onSubmit={next} noValidate className="mt-7">
                  <p className="font-mono text-xs text-signal">Step {step + 1} of 3</p>
                  <h2 className="display mt-2 text-3xl md:text-5xl">{titles[step]}</h2>
                  <div key={step} data-step className="mt-6 min-h-[300px] space-y-5">
                    {step === 0 && (
                      <>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {services.map((s) => {
                            const on = picked.includes(s.title);
                            return (
                              <button type="button" key={s.id} aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== s.title) : [...picked, s.title])}
                                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition ${on ? "border-signal bg-signal/20" : "border-white/15 hover:border-white/50"}`}>
                                <span className="display">{s.title}</span>
                                <span className={`grid size-5 shrink-0 place-items-center rounded-md border ${on ? "border-signal bg-signal text-ink" : "border-white/30"}`}>{on && <Check className="size-3.5" />}</span>
                              </button>
                            );
                          })}
                        </div>
                        <p className="text-sm text-white/50">Pick as many as you like, or continue if you are not sure.</p>
                      </>
                    )}
                    {step === 1 && (
                      <>
                        <label className="block text-sm text-white/70">About the project
                          <textarea rows={4} maxLength={3000} value={data.message} onChange={(e) => set("message", e.target.value)} placeholder="What does your business do, and what should this solve?" aria-invalid={!!errors.message} className={`${field} resize-none`} />
                          {error("message")}
                        </label>
                        {choices("budget", "Budget (optional)", budgets)}
                        {choices("timeline", "Timeline (optional)", timelines)}
                      </>
                    )}
                    {step === 2 && (
                      <>
                        {input("name", "Your name", "text", "name")}
                        {input("email", "Email", "email", "email")}
                        {input("phone", "Phone or WhatsApp (optional)", "tel", "tel")}
                        <input name="website" value={data.website} onChange={(e) => set("website", e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
                      </>
                    )}
                  </div>
                  {failure && <p role="alert" className="mt-4 text-sm text-signal">{failure}</p>}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <button type="button" onClick={() => setStep(step - 1)} className={`flex items-center gap-2 text-sm text-white/70 hover:text-white ${step ? "" : "invisible"}`}><ArrowLeft className="size-4" />Back</button>
                    <button disabled={status === "sending"} className="display flex items-center gap-2 rounded-full bg-signal px-7 py-3.5 text-ink transition hover:bg-white disabled:opacity-60">
                      {step < 2 ? "Continue" : status === "sending" ? "Sending…" : "Send message"}<ArrowRight className="size-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
