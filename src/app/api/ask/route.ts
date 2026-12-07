import { NextResponse } from "next/server";
import { z } from "zod";
import { site } from "@/config/site";
import { services, process as steps, faqs, projects } from "@/config/content";

/**
 * Optional "asli AI": ANTHROPIC_API_KEY set ho toh jawab Claude API se aate hain.
 * Key na ho toh 503, aur browser apne ready jawab use karta hai.
 * Har sawal ka paisa lagta hai: Anthropic Console mein spend limit zaroor lagao.
 */
const body = z.object({
  lang: z.enum(["en", "hinglish"]),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(600) })).min(1).max(8),
});

// Simple per-IP limit (single server). Serverless par Upstash jaisa store use karo.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 15;
}

const facts = () => [
  `Agency: ${site.name}. ${site.description} Based in ${site.location}.`,
  ...services.map((s) => `Service "${s.title}": ${s.line}`),
  `Process: ${steps.map((s) => `${s.title} (${s.text})`).join("; ")}`,
  ...faqs.map((f) => `Q: ${f.q} A: ${f.a}`),
  `Websites shown as work: ${projects.map((p) => `${p.title} (${p.summary})`).join("; ")}`,
  `Contact: the "Chat with us" button on the website.${site.email ? ` Email ${site.email}.` : ""}${site.phone ? ` Phone ${site.phone}.` : ""}`,
].join("\n");

const style = {
  en: "Reply in simple English.",
  hinglish: "Reply in natural, casual Hinglish like a friendly person on a call. Write the reply twice, separated by |||. First in Roman script. Second, the same sentences fully in Devanagari script, with English words also transliterated into Devanagari (for example AI as ए आई, website as वेबसाइट, CRM as सी आर एम), for text-to-speech.",
};

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ error: "off" }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ error: "limit" }, { status: 429 });
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "bad" }, { status: 400 });
  const { lang, messages } = parsed.data;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: process.env.ASSISTANT_MODEL || "claude-haiku-5-5",
      max_tokens: 1500,
      output_config: { effort: "low" },
      system: `You are the AI guide on the website of an agency. Your reply is spoken aloud, so use at most three short sentences, no lists, no markdown, no emojis, and write numbers as words. Never use gendered first-person verb forms in Hindi (avoid "karta hoon" or "karti hoon"); phrase around them, for example "hum kar dete hain" or "ho jata hai". ${style[lang]}
Answer only about this agency, its services and closely related business questions. Use only the facts below. Never invent prices, timelines, client results or guarantees; if the facts do not cover something, say the team will confirm it through "Chat with us". If asked, say you are an AI.

${facts()}`,
      messages,
    }),
    signal: AbortSignal.timeout(20_000),
  }).catch(() => null);
  if (!res?.ok) return NextResponse.json({ error: "upstream" }, { status: 502 });

  const data = (await res.json()) as { content?: { type: string; text?: string }[] };
  const text = data.content?.filter((c) => c.type === "text").map((c) => c.text).join("").trim();
  if (!text) return NextResponse.json({ error: "empty" }, { status: 502 });
  const [show, say] = text.split("|||").map((s) => s.trim());
  return NextResponse.json({ show, say: say || show });
}
