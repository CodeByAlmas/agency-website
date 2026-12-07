"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX, X } from "lucide-react";
import { reels, type Reel } from "@/config/content";
import SplitHeading from "./split-heading";
import { useInView } from "./use-in-view";

const cats = ["All", ...new Set(reels.map((r) => r.category))];
const isImage = (s: string) => /\.(jpe?g|png|webp|avif|gif)$/i.test(s);
// Fixed row height + row-span: tiles kabhi overlap nahi karte
const span: Record<Reel["ratio"], string> = { "16/9": "col-span-2 row-span-2", "9/16": "col-span-1 row-span-2", "4/5": "col-span-1 row-span-2" };
const key = (r: Reel) => r.vimeo ?? r.src ?? r.title;
/** "123456789" ya "123456789/hash" -> player URL. bg=true: bina controls ke loop mein muted */
const vimeoUrl = (id: string, bg: boolean) => {
  const [vid, h] = id.split("/");
  const q = new URLSearchParams(bg ? { background: "1", autoplay: "1", loop: "1", muted: "1", autopause: "0" } : { autoplay: "1", loop: "1", title: "0", byline: "0", portrait: "0" });
  if (h) q.set("h", h);
  return `https://player.vimeo.com/video/${vid}?${q}`;
};

/** Ek tile: view mein aaye tabhi load + play (muted, loop). Click par bada player. */
function Tile({ r, open }: { r: Reel; open: (r: Reel) => void }) {
  const [ref, near] = useInView<HTMLButtonElement>("300px");
  const [vis, setVis] = useState(false);
  const [bad, setBad] = useState(false);
  const [ready, setReady] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const image = !!r.src && isImage(r.src);
  useEffect(() => { if (near) setVis(true); }, [near]);
  useEffect(() => {
    const v = video.current; if (!v) return;
    if (near) v.play().catch(() => {}); else v.pause();
  }, [near, vis]);

  return (
    <button ref={ref} data-cursor="Play" onClick={() => open(r)} aria-label={`Open ${r.title}`}
      className={`group relative overflow-hidden rounded-2xl bg-[#141414] text-left ${span[r.ratio]}`}>
      {vis && !bad && r.vimeo && (
        <iframe src={vimeoUrl(r.vimeo, true)} title={r.title} loading="lazy" allow="autoplay; fullscreen; picture-in-picture" onLoad={() => setReady(true)}
          className="pointer-events-none absolute inset-0 size-full border-0" />
      )}
      {vis && !bad && r.src && (image
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={r.src} alt={r.title} onLoad={() => setReady(true)} onError={() => setBad(true)} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        : <video ref={video} src={r.src} poster={r.poster} muted loop playsInline preload="metadata" onLoadedData={() => setReady(true)} onError={() => setBad(true)} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />)}
      {!ready && (
        <span aria-hidden className="absolute inset-0 grid place-items-center bg-[linear-gradient(110deg,#141414_30%,#222_50%,#141414_70%)] bg-[length:200%_100%] animate-[shimmer_2.4s_linear_infinite]">
          <span className="grid size-14 place-items-center rounded-full bg-white/10 text-white"><Play className="size-6" /></span>
          {process.env.NODE_ENV !== "production" && bad && r.src && <span className="absolute bottom-3 left-3 right-3 font-mono text-[10px] text-white/50">add file: public{r.src}</span>}
        </span>
      )}
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-white">
        <span className="block text-xs text-white/60">{r.category}</span>
        <span className="display block text-lg">{r.title}</span>
      </span>
    </button>
  );
}

function Player({ r, close }: { r: Reel; close: () => void }) {
  const [muted, setMuted] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", k); document.documentElement.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [close]);
  return (
    <div role="dialog" aria-modal aria-label={r.title} data-lenis-prevent onClick={close} className="fixed inset-0 z-[120] grid place-items-center bg-black/90 p-4">
      <div onClick={(e) => e.stopPropagation()} className="relative max-h-[90svh] w-full max-w-5xl" style={{ maxWidth: r.ratio === "16/9" ? undefined : "min(90vw, 480px)" }}>
        {r.vimeo
          ? <div className="mx-auto w-full overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: r.ratio, maxHeight: "85svh" }}><iframe src={vimeoUrl(r.vimeo, false)} title={r.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="size-full border-0" /></div>
          : r.src && isImage(r.src)
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={r.src} alt={r.title} className="mx-auto max-h-[85svh] rounded-2xl object-contain" />
          : <video src={r.src} autoPlay loop playsInline muted={muted} controls className="mx-auto max-h-[85svh] w-full rounded-2xl bg-black" />}
        <p className="mt-3 text-center text-sm text-white/70">{r.category} · {r.title}</p>
        <div className="absolute -top-12 right-0 flex gap-2">
          {!r.vimeo && r.src && !isImage(r.src) && <button onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute" : "Mute"} className="grid size-10 place-items-center rounded-full bg-white/15 text-white hover:bg-white hover:text-ink">{muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}</button>}
          <button onClick={close} aria-label="Close" className="grid size-10 place-items-center rounded-full bg-white/15 text-white hover:bg-white hover:text-ink"><X className="size-5" /></button>
        </div>
      </div>
    </div>
  );
}

export default function Reels() {
  const [cat, setCat] = useState("All");
  const [now, setNow] = useState<Reel | null>(null);
  const list = cat === "All" ? reels : reels.filter((r) => r.category === cat);
  return (
    <section id="reels" className="bg-ink px-4 py-28 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-sm text-white/55">showreel</p>
        <SplitHeading className="mt-3 max-w-4xl text-4xl md:text-7xl">Videos, reels and creatives we make with AI.</SplitHeading>
        <div className="mb-8 mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter showreel">
          {cats.map((c) => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm transition ${c === cat ? "bg-white text-ink" : "bg-white/10 hover:bg-white/20"}`}>{c}</button>)}
        </div>
        <div key={cat} className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[180px] md:grid-cols-4">
          {list.map((r) => <Tile key={key(r)} r={r} open={setNow} />)}
        </div>
      </div>
      {now && <Player r={now} close={() => setNow(null)} />}
    </section>
  );
}
