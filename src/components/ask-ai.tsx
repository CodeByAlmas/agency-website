"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Send, Square, Volume2, VolumeX, X } from "lucide-react";
import { site } from "@/config/site";
import { answer } from "@/lib/knowledge";
import { speak, stopSpeaking, type VoiceLang } from "@/lib/voice";
import { hindiSay } from "@/lib/pronounce";
import { face, moodOfReply, moodOfUser, setMood } from "@/lib/mood";
import { openInquiry } from "./inquiry-modal";

type Msg = { role: "user" | "assistant"; content: string };
type Recognition = { lang: string; onresult: (e: { results: { 0: { transcript: string } }[] }) => void; onend: () => void; onerror: (e: { error: string }) => void; start: () => void; abort: () => void };

const EVENT = "open-ask";
export const openAsk = () => window.dispatchEvent(new CustomEvent(EVENT));

const greet = {
  en: { show: `Hello! I am the AI guide of ${site.name}. Ask me anything about our work.`, say: `Hello! I am the AI guide of ${site.name}. Ask me anything about our work.` },
  hinglish: { show: `Namaste! Main ${site.name} ka AI guide hoon. Hamare kaam ke baare mein kuch bhi poochho.`, say: hindiSay(`नमस्ते! मैं ${site.name} का AI guide हूँ। हमारे काम के बारे में कुछ भी पूछो।`) },
};
const suggestions = {
  en: ["What services do you offer?", "What does it cost?", "How does the calling agent work?", "Show me your work"],
  hinglish: ["Aap kya kya karte ho?", "Price kitna hai?", "Calling agent kaise kaam karta hai?", "Apna kaam dikhao"],
};

export default function AskAi() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<VoiceLang>("hinglish");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [talking, setTalking] = useState(false);
  const [listening, setListening] = useState(false);
  const [sound, setSound] = useState(true);
  const [note, setNote] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const soundOn = useRef(true);
  const rec = useRef<Recognition | null>(null);
  const session = useRef(0);
  const useApi = useRef(true);
  const mood = useRef<ReturnType<typeof moodOfUser> | null>(null);

  const quiet = () => { stopSpeaking(); setTalking(false); };
  const reply = (r: { show: string; say: string }, l: VoiceLang) => {
    setMsgs((m) => [...m, { role: "assistant", content: r.show }]);
    // Robot ka mood: pehle insaan ke tone se (gussa/khush), warna jawab ke tone se
    if (!mood.current) mood.current = moodOfReply(r.show);
    setMood(mood.current, 9000); mood.current = null;
    if (!soundOn.current) return;
    setTalking(true);
    speak(r.show, r.say, l, () => setTalking(false)).then((ok) => {
      if (!ok) { setTalking(false); setNote("This device has no voice installed, so replies are text only."); } else setNote("");
    });
  };
  const begin = (l: VoiceLang) => { mood.current = "happy"; session.current++; rec.current?.abort(); quiet(); setBusy(false); setListening(false); setMsgs([]); setNote(""); setLang(l); reply(greet[l], l); };
  const close = () => { face.attending = false; setMood("neutral"); session.current++; rec.current?.abort(); quiet(); setBusy(false); setListening(false); setOpen(false); };

  useEffect(() => {
    const on = () => { setOpen(true); face.attending = true; window.speechSynthesis?.getVoices(); begin(lang); setTimeout(() => field.current?.focus({ preventScroll: true }), 100); };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  });
  useEffect(() => () => { rec.current?.abort(); stopSpeaking(); }, []);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" }); }, [msgs, busy]);

  async function ask(q: string) {
    const text = q.trim().slice(0, 300);
    if (!text || busy) return;
    quiet(); setBusy(true);
    const um = moodOfUser(text); mood.current = um === "neutral" ? null : um;
    setMood(um === "neutral" ? "thinking" : um);
    const id = session.current;
    const history: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs(history);
    let result: { show: string; say: string } | null = null;
    if (useApi.current) {
      try {
        const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lang, messages: history.slice(-7).map((m) => ({ ...m, content: m.content.slice(0, 600) })) }) });
        if (res.ok) result = await res.json();
        else if (res.status === 503) useApi.current = false;
      } catch { /* network: ready jawab */ }
    }
    if (!result) { await new Promise((r) => setTimeout(r, 500)); result = answer(text, lang); }
    if (id !== session.current) return;
    setBusy(false);
    reply(result, lang);
  }

  function listen() {
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) return setNote("Voice input is not supported in this browser. Use Chrome or Edge, or type your question.");
    quiet();
    const r = new SR();
    rec.current = r;
    r.lang = lang === "en" ? "en-IN" : "hi-IN";
    r.onresult = (e) => ask(e.results[0][0].transcript);
    r.onend = () => setListening(false);
    r.onerror = (e) => { setListening(false); setNote(e.error === "not-allowed" ? "Microphone access is blocked. Allow it in the browser, or type your question." : "I could not hear that. Try again or type."); };
    setListening(true);
    try { r.start(); } catch { setListening(false); }
  }

  if (!open) return null;
  return (
    <div role="dialog" aria-label="Ask our AI" onKeyDown={(e) => e.key === "Escape" && close()} data-lenis-prevent
      className="fixed inset-x-2 bottom-2 z-[60] flex h-[min(560px,82svh)] animate-[rise_.35s_both] flex-col overflow-hidden rounded-[28px] border border-white/15 bg-ink text-white shadow-[0_20px_80px_rgb(255_255_255/.35)] md:inset-x-auto md:bottom-5 md:right-5 md:w-[400px]">
      <div className="flex items-center gap-3 border-b border-white/10 p-4">
        <span className="relative grid size-11 place-items-center rounded-full bg-signal">
          {talking && <span className="absolute inset-0 animate-ping rounded-full bg-signal/60" />}
          <span className="display relative text-ink">AI</span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="display text-lg">Ask our AI</p>
          <div className="flex h-4 items-center gap-[3px]" aria-hidden>
            {Array.from({ length: 18 }, (_, i) => <span key={i} className="h-full w-[3px] rounded bg-signal" style={talking || listening ? { animation: `wave ${0.45 + (i % 5) * 0.11}s ${-i * 0.06}s ease-in-out infinite` } : { transform: "scaleY(.15)" }} />)}
          </div>
        </div>
        <button onClick={() => { soundOn.current = !sound; setSound(!sound); if (sound) quiet(); }} aria-label={sound ? "Mute voice" : "Unmute voice"} className="grid size-9 place-items-center rounded-full bg-white/10">{sound ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}</button>
        <button onClick={close} aria-label="Close assistant" className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-signal"><X className="size-4" /></button>
      </div>
      <div className="flex gap-2 px-4 pt-3" role="group" aria-label="Assistant language">
        {([["hinglish", "Hinglish"], ["en", "English"]] as const).map(([id, label]) => (
          <button key={id} aria-pressed={lang === id} onClick={() => begin(id)} className={`rounded-full px-4 py-1.5 text-xs ${lang === id ? "bg-white text-ink" : "bg-white/10"}`}>{label}</button>
        ))}
        {talking && <button onClick={quiet} className="ml-auto flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs"><Square className="size-3" />Stop</button>}
      </div>
      <div ref={log} role="log" className="flex-1 space-y-3 overflow-y-auto p-4">
        {msgs.map((m, i) => <p key={i} className={`w-fit max-w-[88%] animate-[rise_.3s_both] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-signal text-ink" : "bg-white/10"}`}>{m.content}</p>)}
        {busy && <p className="w-fit animate-pulse rounded-2xl bg-white/10 px-4 py-2.5 text-sm">Thinking…</p>}
      </div>
      {note && <p role="status" className="px-4 pb-2 text-xs text-signal">{note}</p>}
      <div className="no-bar flex shrink-0 gap-2 overflow-x-auto px-4 pb-3">
        {suggestions[lang].map((s) => <button key={s} disabled={busy} onClick={() => ask(s)} className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 text-xs hover:border-signal disabled:opacity-40">{s}</button>)}
        <button onClick={() => { close(); openInquiry(); }} className="shrink-0 rounded-full bg-white px-3 py-1.5 text-xs text-ink">Chat with us</button>
      </div>
      <form className="flex gap-2 border-t border-white/10 p-3" onSubmit={(e) => { e.preventDefault(); const v = field.current!.value; if (!busy && v.trim()) { field.current!.value = ""; ask(v); } }}>
        <button type="button" onClick={listen} disabled={busy || listening} aria-label="Speak your question" className={`grid size-11 shrink-0 place-items-center rounded-xl ${listening ? "bg-signal text-ink" : "bg-white/10"}`}><Mic className="size-5" /></button>
        <input ref={field} maxLength={300} aria-label="Your question" placeholder={listening ? "Listening…" : lang === "en" ? "Type your question" : "Apna sawal likho"} className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 px-3 text-base outline-none focus:border-signal" />
        <button aria-label="Send question" className="grid size-11 shrink-0 place-items-center rounded-xl bg-signal text-ink"><Send className="size-4" /></button>
      </form>
    </div>
  );
}
