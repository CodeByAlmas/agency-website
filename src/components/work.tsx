"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Hand, Monitor, Plus, RotateCw, Smartphone } from "lucide-react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { projects, type Project } from "@/config/content";
import Statement from "./statement";
import { useInView } from "./use-in-view";
import { openInquiry } from "./inquiry-modal";

const categories = ["All", ...new Set(projects.map((p) => p.category))];
const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Browser/phone frame: asli website andar chalti hai (ya screenshot, agar diya ho). */
function Preview({ p, device }: { p: Project; device: "desktop" | "mobile" }) {
  const [ref, near] = useInView<HTMLDivElement>("200px");
  const [seen, setSeen] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  // Jo sites iframe allow nahi karti unke liye screenshot default hota hai
  const [live, setLive] = useState(!!p.embed);
  const [shotFail, setShotFail] = useState(false);
  const shot = `https://image.thum.io/get/width/1280/crop/2400/noanimate/${p.url}`;
  const shot2 = `https://api.microlink.io/?url=${encodeURIComponent(p.url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`;
  useEffect(() => { if (near) setSeen(true); }, [near]);
  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  const mobile = device === "mobile";
  const virtual = mobile ? 390 : 1280;
  const frameW = mobile ? Math.min(size.w - 24, (size.h - 24) * 0.5) : size.w;
  const frameH = mobile ? size.h - 24 : size.h;
  const scale = frameW > 0 ? frameW / virtual : 1;

  return (
    <div ref={ref} onPointerLeave={(e) => e.pointerType === "mouse" && setActive(false)} className="relative grid h-[460px] place-items-center overflow-hidden bg-[#141414] md:h-[540px]">
      <div className={`relative overflow-hidden bg-white transition-[width,border-radius] duration-500 ${mobile ? "rounded-[30px] border-[8px] border-ink box-content" : ""}`} style={{ width: frameW || "100%", height: mobile ? frameH - 16 : "100%" }}>
        <div className="absolute inset-0 grid place-items-center bg-ink p-6 text-center text-white">
          <div><p className="display text-3xl">{p.title}</p><p className="mt-2 animate-pulse font-mono text-xs text-white/60">{loaded ? "" : "Loading live preview…"}</p></div>
        </div>
        {(p.image || (!live && seen))
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={p.image ?? (shotFail ? shot2 : shot)} alt={`${p.title} website`} onLoad={() => setLoaded(true)} onError={() => setShotFail(true)} className="shot absolute inset-x-0 top-0 w-full" />
          : live && seen && size.w > 0 && (
            <iframe src={p.url} title={`${p.title} live preview`} onLoad={() => setLoaded(true)} loading="lazy" tabIndex={active ? 0 : -1}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerPolicy="strict-origin-when-cross-origin"
              className="absolute left-0 top-0 origin-top-left border-0" style={{ width: virtual, height: (mobile ? frameH - 16 : size.h) / scale, transform: `scale(${scale})`, pointerEvents: active ? "auto" : "none" }} />
          )}
      </div>
      {/* Bina tap ke preview page ka scroll nahi rokta */}
      {!p.image && live && !active && (
        <button onClick={() => setActive(true)} className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-signal px-5 py-3 text-sm font-medium text-ink shadow-xl transition-transform hover:scale-105">
          <Hand className="size-4" />Tap to use this website
        </button>
      )}
      {!p.image && (
        <div className="absolute left-3 top-3 flex rounded-full bg-ink/90 p-1 text-xs text-white backdrop-blur">
          {([["Screenshot", false], ["Live", true]] as const).map(([n, v]) => (
            <button key={n} aria-pressed={live === v} onClick={() => { setLive(v); setActive(false); }} className={`rounded-full px-3 py-1.5 transition ${live === v ? "bg-white text-ink" : "hover:bg-white/15"}`}>{n}</button>
          ))}
        </div>
      )}
      {active && <button onClick={() => setActive(false)} className="absolute right-3 top-3 rounded-full bg-ink px-4 py-2 text-xs text-white">Done</button>}
    </div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(projects[0].url);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [reload, setReload] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const p = list.find((x) => x.url === current) ?? list[0];

  useEffect(() => { if (window.innerWidth < 768) setDevice("mobile"); }, []);
  useGSAP(() => {
    if (reducedMotion()) return;
    gsap.fromTo(stage.current, { clipPath: "inset(0 0 100% 0 round 28px)" }, { clipPath: "inset(0 0 0% 0 round 28px)", duration: 0.7, ease: "power4.out", clearProps: "clipPath" });
  }, { dependencies: [p.url] });

  const tool = (on: boolean) => `grid size-9 place-items-center rounded-lg ${on ? "bg-white text-ink" : "bg-white/10 hover:bg-white/20"}`;

  return (
    <section id="work" className="px-4 pb-24 pt-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Statement label="Work" text="Websites we have built. Open one and use it right here." />
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter work">
          {categories.map((c) => <button key={c} aria-pressed={c === filter} onClick={() => setFilter(c)} className={`rounded-full px-4 py-2 text-sm transition ${c === filter ? "bg-ink text-white" : "bg-mist hover:bg-white"}`}>{c}</button>)}
        </div>
        <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
          <ul className="no-bar flex min-w-0 gap-3 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {list.map((x) => {
              const on = x.url === p.url;
              return (
                <li key={x.url} className="w-64 shrink-0 lg:w-auto">
                  <button data-cursor="Open" aria-pressed={on} onClick={() => setCurrent(x.url)} className={`group flex size-full items-center gap-4 rounded-2xl p-4 text-left transition ${on ? "bg-ink text-white" : "bg-white hover:bg-mist"}`}>
                    <span className={`display grid size-12 shrink-0 place-items-center rounded-xl text-xl transition-transform group-hover:rotate-[-8deg] ${on ? "bg-signal text-ink" : "bg-ink text-white"}`}>{x.title.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                    <span className="min-w-0"><span className="display block text-lg">{x.title}</span><span className={`block text-xs ${on ? "text-white/60" : "text-slate"}`}>{x.category}</span></span>
                  </button>
                </li>
              );
            })}
            <li className="w-64 shrink-0 lg:w-auto">
              <button onClick={() => openInquiry("Websites and Web Apps")} className="flex size-full items-center gap-4 rounded-2xl border-2 border-dashed border-ink/25 p-4 text-left transition hover:border-ink hover:bg-white">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-white"><Plus className="size-6" /></span>
                <span><span className="display block text-lg">Your project next</span><span className="block text-xs text-slate">Tell us what to build</span></span>
              </button>
            </li>
          </ul>

          <div ref={stage} className="min-w-0 overflow-hidden rounded-[28px] bg-ink text-white">
            <div className="flex items-center gap-2 p-3">
              <span aria-hidden className="hidden gap-1.5 px-1 sm:flex"><i className="size-3 rounded-full bg-signal" /><i className="size-3 rounded-full bg-white/30" /><i className="size-3 rounded-full bg-white/30" /></span>
              <p className="min-w-0 flex-1 truncate rounded-lg bg-white/10 px-3 py-2 font-mono text-xs">{host(p.url)}</p>
              <button onClick={() => setDevice("desktop")} aria-label="Desktop view" aria-pressed={device === "desktop"} className={tool(device === "desktop")}><Monitor className="size-4" /></button>
              <button onClick={() => setDevice("mobile")} aria-label="Mobile view" aria-pressed={device === "mobile"} className={tool(device === "mobile")}><Smartphone className="size-4" /></button>
              <button onClick={() => setReload(reload + 1)} aria-label="Reload preview" className={tool(false)}><RotateCw className="size-4" /></button>
              <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} in a new tab`} className={tool(false)}><ArrowUpRight className="size-4" /></a>
            </div>
            <Preview key={`${p.url}-${reload}`} p={p} device={device} />
            <div className="grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-center md:p-6">
              <div>
                <p className="text-white/80">{p.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-2">{p.highlights.map((h) => <li key={h} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs"><Check className="size-3 text-signal" />{h}</li>)}</ul>
              </div>
              <a href={p.url} target="_blank" rel="noreferrer" className="flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-ink hover:bg-mist">Visit website<ArrowUpRight className="size-4" /></a>
              <p className="text-xs text-white/45 md:col-span-2">Screenshot hover karne par scroll hota hai. Live blank ho toh Visit website use karo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
