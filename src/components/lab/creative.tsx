"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Shuffle } from "lucide-react";
import { chip, input, panel, primary } from "./ui";

const palettes = [["#ff3b47", "#0a0d11", "#ffffff"], ["#36238c", "#ffd84d", "#ffffff"], ["#a8fff4", "#0a0d11", "#0a0d11"], ["#f238e8", "#fff49a", "#0a0d11"], ["#0a0d11", "#2f5bff", "#ffffff"]];
const layouts = ["Orbit", "Stripes", "Blocks"];

/** Asli poster maker: canvas par banta hai aur PNG download hota hai. */
export default function Creative() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [brand, setBrand] = useState("Your Brand");
  const [head, setHead] = useState("Festive Sale");
  const [offer, setOffer] = useState("Flat 30% off");
  const [pal, setPal] = useState(0);
  const [layout, setLayout] = useState(0);

  useEffect(() => {
    let live = true;
    document.fonts.load('700 100px "Chakra Petch"').then(() => {
      const g = canvas.current?.getContext("2d");
      if (!live || !g) return;
      const [bg, accent, ink] = palettes[pal], W = 1080;
      g.fillStyle = bg; g.fillRect(0, 0, W, W);
      g.fillStyle = accent; g.strokeStyle = accent;
      if (layout === 0) { g.beginPath(); g.arc(860, 230, 190, 0, 7); g.fill(); g.lineWidth = 10; for (const r of [260, 340]) { g.beginPath(); g.arc(860, 230, r, 0, 7); g.stroke(); } }
      if (layout === 1) { g.save(); g.translate(540, 200); g.rotate(-0.25); for (let i = -3; i < 3; i++) g.fillRect(-800, i * 110, 1600, 48); g.restore(); }
      if (layout === 2) for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2 === 0) g.fillRect(i * 216, j * 140, 216, 140);
      g.textBaseline = "alphabetic"; g.textAlign = "left";
      const fit = (text: string, size: number, y: number, color: string) => {
        let s = size;
        do { g.font = `700 ${s}px "Chakra Petch", sans-serif`; s -= 4; } while (g.measureText(text).width > 920 && s > 20);
        g.fillStyle = color; g.fillText(text, 80, y);
      };
      g.fillStyle = bg; g.fillRect(0, 470, W, 610);
      fit(head.toUpperCase(), 170, 660, ink);
      fit(offer, 92, 790, ink);
      fit(brand, 52, 990, ink);
      g.fillStyle = accent; g.fillRect(80, 850, 220, 14);
    });
    return () => { live = false; };
  }, [brand, head, offer, pal, layout]);

  const field = (label: string, value: string, set: (v: string) => void) => (
    <label className="block text-sm">{label}<input value={value} maxLength={28} onChange={(e) => set(e.target.value)} className={`${input} mt-1.5`} /></label>
  );
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_minmax(0,440px)]">
      <div className={`${panel} space-y-4 p-4`}>
        {field("Brand", brand, setBrand)}{field("Headline", head, setHead)}{field("Offer", offer, setOffer)}
        <div className="flex flex-wrap gap-2">{palettes.map((p, i) => <button key={i} aria-label={`Colour set ${i + 1}`} aria-pressed={i === pal} onClick={() => setPal(i)} style={{ background: `linear-gradient(135deg, ${p[0]} 50%, ${p[1]} 50%)` }} className={`size-10 rounded-full border border-white/30 ${i === pal ? "ring-2 ring-signal ring-offset-2 ring-offset-ink" : ""}`} />)}</div>
        <div className="flex flex-wrap gap-2">{layouts.map((l, i) => <button key={l} aria-pressed={i === layout} onClick={() => setLayout(i)} className={`${chip} ${i === layout ? "!border-signal bg-signal/15" : ""}`}>{l}</button>)}</div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => { setPal(Math.floor(Math.random() * palettes.length)); setLayout((layout + 1) % layouts.length); }} className={`${chip} flex items-center gap-2`}><Shuffle className="size-4" />Remix</button>
          <button onClick={() => canvas.current?.toBlob((b) => { if (!b) return; const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "poster.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); })} className={`${primary} flex items-center gap-2`}><Download className="size-4" />Download PNG</button>
        </div>
      </div>
      <canvas ref={canvas} width={1080} height={1080} aria-label={`Poster preview: ${head}, ${offer}, ${brand}`} className="aspect-square w-full rounded-2xl" />
    </div>
  );
}
