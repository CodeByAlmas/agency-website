"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Phone, PhoneOff, Send, Volume2, VolumeX } from "lucide-react";
import { site } from "@/config/site";
import { langs, detect, type Intent, type Lang } from "./call-script";
import { Pipeline, chip, input, panel, wait } from "./ui";

type Msg = { who: "agent" | "you"; text: string };
type Recognition = { lang: string; onresult: (e: { results: { 0: { transcript: string } }[] }) => void; onend: () => void; onerror: (e: { error: string }) => void; start: () => void; abort: () => void };

const steps = [
  { name: "Listen", what: "Speech-to-text turns your voice into words" },
  { name: "Understand", what: "Finds what you want: demo, price, timing" },
  { name: "Decide", what: "Picks the reply and the action to take" },
  { name: "Act", what: "Books the slot and saves it in the CRM" },
  { name: "Speak", what: "Text-to-speech says the reply aloud" },
];

export default function Calling() {
  const [lang, setLang] = useState<Lang>(langs[0]);
  const [state, setState] = useState<"idle" | "ringing" | "live" | "ended">("idle");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState(-1);
  const [busy, setBusy] = useState(false);
  const [awaiting, setAwaiting] = useState(false);
  const [record, setRecord] = useState<{ intent: string; booking?: string }>({ intent: "Not known yet" });
  const [seconds, setSeconds] = useState(0);
  const [sound, setSound] = useState(true);
  const [listening, setListening] = useState(false);
  const [note, setNote] = useState("");
  const session = useRef(0);
  const soundOn = useRef(true);
  const rec = useRef<Recognition | null>(null);
  const log = useRef<HTMLDivElement>(null);

  const stopAll = () => {
    session.current++;
    rec.current?.abort();
    window.speechSynthesis?.cancel();
    setBusy(false); setListening(false); setStep(-1);
  };
  useEffect(() => () => { session.current++; rec.current?.abort(); window.speechSynthesis?.cancel(); }, []);
  useEffect(() => {
    if (state !== "live") return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [state]);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" }); }, [msgs]);

  const speak = (text: string, l: Lang) => new Promise<void>((done) => {
    const synth = window.speechSynthesis;
    const readTime = Math.min(9000, 900 + text.length * 55);
    if (!soundOn.current || !synth) return void setTimeout(done, readTime * 0.6);
    const voices = synth.getVoices();
    const base = l.voice.slice(0, 2);
    const voice = voices.find((v) => v.lang.replace("_", "-") === l.voice) ?? voices.find((v) => v.lang.startsWith(base));
    if (voices.length && !voice) {
      setNote(`This device has no ${l.label} voice installed, so you see the reply as text.`);
      return void setTimeout(done, readTime * 0.6);
    }
    setNote("");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = l.voice;
    if (voice) u.voice = voice;
    const cap = setTimeout(done, readTime * 2); // kuch browsers onend nahi bhejte
    u.onend = u.onerror = () => { clearTimeout(cap); done(); };
    synth.cancel();
    synth.speak(u);
  });

  async function agentSays(text: string, l: Lang, id: number) {
    setStep(4);
    setMsgs((m) => [...m, { who: "agent", text }]);
    await speak(text, l);
    if (id !== session.current) return;
    setStep(-1);
    setBusy(false);
  }

  async function start(l = lang) {
    stopAll();
    const id = session.current;
    setMsgs([]); setSeconds(0); setAwaiting(false); setRecord({ intent: "Not known yet" }); setNote("");
    setState("ringing"); setBusy(true);
    window.speechSynthesis?.getVoices();
    await wait(1400);
    if (id !== session.current) return;
    setState("live");
    agentSays(l.greet, l, id);
  }

  async function handle(text: string, known?: Intent) {
    if (state !== "live" || busy || !text.trim()) return;
    const id = session.current;
    const alive = () => id === session.current;
    setBusy(true);
    setMsgs((m) => [...m, { who: "you", text }]);
    setStep(0); await wait(350); if (!alive()) return;
    setStep(1);
    let intent = known ?? detect(text, lang, awaiting);
    if (!awaiting && (intent === "time1" || intent === "time2")) intent = "unknown";
    await wait(450); if (!alive()) return;
    setStep(2); await wait(450); if (!alive()) return;

    const names: Record<Intent, string> = { book: "Wants a demo", price: "Asked about price", hours: "Asked about timings", human: "Wants a person", bye: "Ending the call", time1: "Chose a time", time2: "Chose a time", unknown: "Unclear" };
    if (intent !== "bye" && intent !== "unknown") setRecord((r) => ({ ...r, intent: names[intent] }));

    let reply: string;
    if (intent === "time1" || intent === "time2") {
      const t = lang.times[intent === "time1" ? 0 : 1];
      setStep(3); await wait(700); if (!alive()) return;
      setRecord({ intent: "Demo booked", booking: `Tomorrow, ${intent === "time1" ? "11:00 AM" : "4:00 PM"}` });
      setAwaiting(false);
      reply = lang.booked(t);
    } else if (intent === "book") {
      setAwaiting(true);
      reply = lang.askTime;
    } else reply = lang[intent];

    await agentSays(reply, lang, id);
    if (intent === "bye" && alive()) setState("ended");
  }

  function listen() {
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) return setNote("Voice input is not supported in this browser. Use Chrome or Edge, or tap a reply.");
    const r = new SR();
    rec.current = r;
    r.lang = lang.voice;
    r.onresult = (e) => handle(e.results[0][0].transcript);
    r.onend = () => setListening(false);
    r.onerror = (e) => { setListening(false); setNote(e.error === "not-allowed" ? "Microphone access is blocked. Allow it in the browser, or tap a reply." : "I could not hear that. Try again or tap a reply."); };
    window.speechSynthesis?.cancel();
    setListening(true);
    try { r.start(); } catch { setListening(false); }
  }

  const options: [string, Intent][] = awaiting
    ? [[lang.times[0], "time1"], [lang.times[1], "time2"]]
    : (["book", "price", "hours", "human", "bye"] as const).map((k) => [lang.say[k], k]);
  const mm = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const live = state === "live";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Call language">
        {langs.map((l) => (
          <button key={l.id} aria-pressed={l.id === lang.id} onClick={() => { setLang(l); if (state === "live" || state === "ringing") start(l); else { setMsgs([]); setState("idle"); } }}
            className={`rounded-full px-4 py-2 text-sm transition ${l.id === lang.id ? "bg-white text-ink" : "bg-white/10 hover:bg-white/20"}`}>{l.label}</button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[300px_1fr_220px]">
        {/* phone */}
        <div className="mx-auto flex h-[500px] w-full max-w-[300px] flex-col items-center rounded-[44px] border-[8px] border-[#2a313b] bg-gradient-to-b from-[#2a1217] to-[#07090d] p-5">
          <span className="h-5 w-24 rounded-full bg-black" />
          <div className="relative mt-10 grid size-28 place-items-center rounded-full bg-signal text-ink">
            {(state === "ringing" || step === 4) && <><span className="absolute inset-0 animate-ping rounded-full bg-signal/50" /><span className="absolute -inset-4 animate-pulse rounded-full border border-signal/50" /></>}
            <span className="display relative text-3xl">AI</span>
          </div>
          <p className="display mt-6 text-xl">{site.name} Agent</p>
          <p className="mt-1 font-mono text-xs text-signal" aria-live="polite">{state === "idle" ? "Ready to call" : state === "ringing" ? "Ringing…" : state === "live" ? mm : `Call ended ${mm}`}</p>
          <div className="mt-6 flex h-14 w-full items-center justify-center gap-1" aria-hidden>
            {Array.from({ length: 26 }, (_, i) => (
              <span key={i} className="h-full w-1 rounded-full bg-signal" style={step === 4 || listening ? { animation: `wave ${0.5 + (i % 5) * 0.12}s ${-i * 0.07}s ease-in-out infinite` } : { transform: "scaleY(.07)" }} />
            ))}
          </div>
          <div className="mt-auto flex items-center gap-4">
            <button onClick={() => { soundOn.current = !sound; setSound(!sound); if (sound) window.speechSynthesis?.cancel(); }} aria-label={sound ? "Mute voice" : "Unmute voice"} className="grid size-12 place-items-center rounded-full bg-white/10">
              {sound ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
            </button>
            {live || state === "ringing"
              ? <button onClick={() => { stopAll(); setState("ended"); }} aria-label="End call" className="grid size-16 place-items-center rounded-full bg-[#ff3b47]"><PhoneOff className="size-7" /></button>
              : <button onClick={() => start()} aria-label="Start call" className="grid size-16 animate-pulse place-items-center rounded-full bg-[#22c55e]"><Phone className="size-7" /></button>}
            <button onClick={listen} disabled={!live || busy || listening} aria-label="Speak your reply" className={`grid size-12 place-items-center rounded-full disabled:opacity-35 ${listening ? "bg-white text-ink" : "bg-white/10"}`}><Mic className="size-5" /></button>
          </div>
        </div>

        {/* transcript */}
        <div className={`${panel} flex h-[500px] min-w-0 flex-col p-4`}>
          <div ref={log} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto" role="log">
            {!msgs.length && <p className="grid h-full place-items-center text-center text-white/60">{state === "ringing" ? "Connecting…" : "Press the green button to start a call."}</p>}
            {msgs.map((m, i) => (
              <p key={i} className={`w-fit max-w-[85%] animate-[rise_.3s_both] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.who === "you" ? "ml-auto bg-signal text-ink" : "bg-white/10"}`}>{m.text}</p>
            ))}
          </div>
          {live && (
            <>
              <div className="flex flex-wrap gap-2 py-3">{options.map(([t, k]) => <button key={k} disabled={busy} onClick={() => handle(t, k)} className={chip}>{t}</button>)}</div>
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; const v = new FormData(f).get("q") as string; if (!busy) { handle(v); f.reset(); } }}>
                <input name="q" className={input} placeholder={listening ? "Listening…" : "Or type what you want to say"} aria-label="Type your reply" />
                <button aria-label="Send" className="grid w-12 place-items-center rounded-xl bg-white/10 hover:bg-signal"><Send className="size-4" /></button>
              </form>
            </>
          )}
          {note && <p role="status" className="mt-2 text-xs text-signal">{note}</p>}
        </div>

        {/* CRM card */}
        <div className={`${panel} p-4 font-mono text-xs`}>
          <p className="display text-base">Saved to CRM</p>
          <dl className="mt-4 space-y-3">
            {[["Caller", "Demo visitor"], ["Language", lang.label], ["Intent", record.intent], ["Booking", record.booking ?? "None"], ["Duration", mm]].map(([k, v]) => (
              <div key={k} className="border-b border-white/10 pb-2"><dt className="text-white/50">{k}</dt><dd className={`mt-1 ${k === "Booking" && record.booking ? "text-signal" : ""}`}>{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      <Pipeline steps={steps} active={listening ? 0 : step} />
    </div>
  );
}
