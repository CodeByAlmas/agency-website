import { englishSay } from "./pronounce";

/** Robot ki awaaz. `voice.speaking` ko 3D robot har frame padhta hai. */
export const voice = { speaking: false };
export type VoiceLang = "en" | "hinglish";

let turn = 0;
let audio: HTMLAudioElement | null = null;
let serverOk = true; // /api/tts 503 de toh browser voice par chale jao

export function stopSpeaking() {
  turn++;
  voice.speaking = false;
  if (typeof window === "undefined") return;
  window.speechSynthesis?.cancel();
  if (audio) { audio.pause(); audio.src = ""; audio = null; }
}

/** Sabse natural lagne wali installed voice: Edge "Natural"/Google/cloud voices ko upar rakhta hai. */
function pick(voices: SpeechSynthesisVoice[], lang: VoiceLang) {
  const score = (v: SpeechSynthesisVoice) => {
    const l = v.lang.replace("_", "-").toLowerCase();
    let s = 0;
    if (lang === "hinglish") s += l.startsWith("hi") ? 100 : l === "en-in" ? 55 : l.startsWith("en") ? 15 : 0;
    else s += l === "en-in" ? 100 : l === "en-gb" ? 60 : l.startsWith("en") ? 50 : 0;
    if (/natural|neural|online|enhanced|premium/i.test(v.name)) s += 50;
    if (/google/i.test(v.name)) s += 25;
    if (/microsoft/i.test(v.name)) s += 10;
    if (!v.localService) s += 6;
    if (/ravi|prabhat|madhur|hemant|rishi|male/i.test(v.name)) s += 4;
    return s;
  };
  const best = [...voices].sort((a, b) => score(b) - score(a))[0];
  return best && score(best) >= 15 ? best : undefined;
}

async function viaServer(text: string, lang: VoiceLang, id: number, onDone: () => void) {
  try {
    const res = await fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, lang }) });
    if (res.status === 503) { serverOk = false; return false; }
    if (!res.ok) return false;
    const url = URL.createObjectURL(await res.blob());
    if (id !== turn) { URL.revokeObjectURL(url); return true; }
    const a = new Audio(url);
    audio = a;
    const end = () => { URL.revokeObjectURL(url); if (id === turn) { voice.speaking = false; onDone(); } };
    a.onended = end; a.onerror = end;
    voice.speaking = true;
    await a.play();
    return true;
  } catch { return false; }
}

/**
 * `show` Roman text, `say` bolne ka version (Hinglish mein Devanagari).
 * Pehle server awaaz (agar key set hai), warna device ki sabse achhi voice.
 * Returns true agar kuch bola ja raha hai.
 */
export async function speak(show: string, say: string, lang: VoiceLang, onDone: () => void): Promise<boolean> {
  stopSpeaking();
  const id = turn;
  const text = lang === "en" ? englishSay(show) : say;
  if (serverOk && (await viaServer(text, lang, id, onDone))) return true;
  if (id !== turn) return true;
  const synth = window.speechSynthesis;
  if (!synth) return false;
  const voices = synth.getVoices();
  const chosen = pick(voices, lang);
  if (voices.length && !chosen) return false;
  const useDev = lang === "hinglish" && !!chosen && chosen.lang.toLowerCase().startsWith("hi");
  const spoken = lang === "en" ? text : useDev ? say : show;
  // Chrome lambe utterance beech mein kaat deta hai, isliye sentence-wise
  const parts = spoken.match(/[^.!?।]+[.!?।]*/g)?.map((s) => s.trim()).filter(Boolean) ?? [spoken];
  let left = parts.length;
  const finish = () => { if (id !== turn) return; voice.speaking = false; onDone(); };
  const cap = setTimeout(finish, 4000 + spoken.length * 110); // kuch browsers onend nahi bhejte
  voice.speaking = true;
  for (const part of parts) {
    const u = new SpeechSynthesisUtterance(part);
    u.lang = chosen?.lang ?? (lang === "hinglish" ? "hi-IN" : "en-IN");
    if (chosen) u.voice = chosen;
    u.rate = 0.97; u.pitch = 1;
    u.onend = u.onerror = () => { if (--left === 0) { clearTimeout(cap); finish(); } };
    synth.speak(u);
  }
  return true;
}
