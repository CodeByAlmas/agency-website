import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * Natural insaani awaaz (optional, paid). Key set na ho toh 503 aur browser apni voice use karta hai.
 *  - ELEVENLABS_API_KEY (+ ELEVENLABS_VOICE_ID): Hindi/Hinglish ke liye behtareen
 *  - OPENAI_API_KEY (gpt-4o-mini-tts): alternative
 * Har baar bolne ka paisa lagta hai: provider dashboard mein spend limit lagao.
 */
const body = z.object({ text: z.string().min(1).max(500), lang: z.enum(["en", "hinglish"]) });

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 25;
}

export async function POST(req: Request) {
  const eleven = process.env.ELEVENLABS_API_KEY, openai = process.env.OPENAI_API_KEY;
  if (!eleven && !openai) return NextResponse.json({ error: "off" }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ error: "limit" }, { status: 429 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "bad" }, { status: 400 });
  const { text, lang } = parsed.data;

  const res = eleven
    ? await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${process.env.ELEVENLABS_VOICE_ID || "pNInz6obpgDQGcFmaJgB"}?output_format=mp3_44100_128`, {
        method: "POST",
        headers: { "xi-api-key": eleven, "content-type": "application/json" },
        body: JSON.stringify({ text, model_id: process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2", voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true } }),
        signal: AbortSignal.timeout(20_000),
      }).catch(() => null)
    : await fetch("https://api.openai.com/v1/audio/speech", {
        method: "POST",
        headers: { Authorization: `Bearer ${openai}`, "content-type": "application/json" },
        body: JSON.stringify({
          model: "gpt-4o-mini-tts", voice: process.env.OPENAI_VOICE || "ash", response_format: "mp3", input: text,
          instructions: lang === "hinglish"
            ? "Speak like a friendly young Indian professional chatting naturally in Hinglish. Warm, relaxed pace, natural pauses, clear Hindi and English words."
            : "Speak like a friendly Indian professional in natural conversational English. Warm, relaxed pace, natural pauses.",
        }),
        signal: AbortSignal.timeout(20_000),
      }).catch(() => null);
  if (!res?.ok) return NextResponse.json({ error: "upstream" }, { status: 502 });
  return new Response(res.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
}
