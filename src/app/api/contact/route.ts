import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/inquiry";
import { site } from "@/config/site";

// Simple per-IP limit (single server). Serverless par Upstash jaisa store use karo.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return fail("Too many messages. Please try again in 10 minutes.", 429);

  const parsed = inquirySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("Please check the form fields and try again.", 400);
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true });

  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env;
  if (!key || !to || !from) return fail("The form is not connected to email yet, so your message was not sent.", 503);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from, to, reply_to: d.email,
      subject: `New enquiry for ${site.name}: ${d.name.replace(/[\r\n]/g, " ")}`,
      text: `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || "-"}\nService: ${d.service || "-"}\nBudget: ${d.budget || "-"}\nTimeline: ${d.timeline || "-"}\n\n${d.message}`,
    }),
  }).catch(() => null);

  if (!res?.ok) return fail("Your message was not sent. Please try again.", 502);
  return NextResponse.json({ ok: true });
}
