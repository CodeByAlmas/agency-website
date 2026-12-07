"use client";
import { useEffect, useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";

/**
 * Tech graphics jo section mein tairte hain: scroll par alag speed, cursor par halka khinchav.
 * `tone` section ke background ke hisaab se ("dark" = safed lines, "light" = kaali).
 */
const mono = { fontFamily: "var(--font-mono)" } as const;
const S = ({ children, w = 120, h = 120 }: { children: React.ReactNode; w?: number; h?: number }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const glyphs: React.ReactNode[] = [
  <S key="chip"><rect x="32" y="32" width="56" height="56" rx="8" />{[44, 60, 76].flatMap((p) => [<path key={`a${p}`} d={`M${p} 32V16M${p} 88v16`} />, <path key={`b${p}`} d={`M32 ${p}H16M88 ${p}h16`} />])}<text x="60" y="66" textAnchor="middle" fontSize="18" fill="currentColor" stroke="none" style={mono}>AI</text></S>,
  <S key="tag" w={150} h={70}><text x="4" y="46" fontSize="40" fill="currentColor" stroke="none" style={mono}>{"</>"}</text></S>,
  <S key="net"><circle cx="30" cy="30" r="8" /><circle cx="92" cy="44" r="8" /><circle cx="52" cy="92" r="8" /><circle cx="60" cy="58" r="5" fill="currentColor" /><path d="M37 34l18 20M85 47L65 56M56 84l3-20M36 37l12 48" /></S>,
  <S key="wave" w={140} h={70}>{[8, 22, 40, 26, 50, 30, 14, 36, 20, 10].map((h, i) => <path key={i} d={`M${10 + i * 13} ${35 - h / 2}v${h}`} strokeWidth="4" />)}</S>,
  <S key="term" w={170} h={110}><rect x="4" y="4" width="162" height="102" rx="10" /><path d="M4 26h162" /><circle cx="18" cy="15" r="2.5" fill="currentColor" /><circle cx="30" cy="15" r="2.5" /><text x="16" y="52" fontSize="13" fill="currentColor" stroke="none" style={mono}>$ agent --start</text><text x="16" y="72" fontSize="13" fill="currentColor" stroke="none" opacity=".6" style={mono}>calls: answering</text><rect x="16" y="82" width="9" height="14" fill="currentColor" stroke="none" style={{ animation: "blink 1s steps(1) infinite" }} /></S>,
  <S key="hex"><path d="M60 8l44 26v52L60 112 16 86V34z" /><path d="M60 8v52l44 26M60 60L16 86" opacity=".5" /></S>,
  <S key="cur" w={90} h={100}><path d="M14 8l60 40-26 6 14 34-12 6-14-34-22 18z" fill="currentColor" fillOpacity=".12" /></S>,
  <S key="bin" w={170} h={60}><text x="0" y="24" fontSize="14" fill="currentColor" stroke="none" style={mono}>01001000 01101001</text><text x="0" y="46" fontSize="14" fill="currentColor" stroke="none" opacity=".5" style={mono}>0x4149 // ready</text></S>,
  <S key="gear"><circle cx="60" cy="60" r="16" /><path d="M60 14v14M60 92v14M14 60h14M92 60h14M28 28l10 10M82 82l10 10M92 28L82 38M38 82L28 92" /><circle cx="60" cy="60" r="40" strokeDasharray="3 7" /></S>,
  <S key="brace" w={110} h={90}><text x="0" y="68" fontSize="70" fill="currentColor" stroke="none" style={mono}>{"{ }"}</text></S>,
];
const spots = [
  ["left-[3%] top-[8%]", 0.9, 22], ["right-[5%] top-[14%]", 0.8, -30], ["left-[8%] bottom-[10%]", 1, 34], ["right-[9%] bottom-[12%]", 0.7, -18],
  ["left-[44%] top-[3%]", 0.7, 16], ["right-[30%] bottom-[4%]", 0.8, -26],
] as const;

export default function Floaters({ tone = "dark", set = 0, className = "" }: { tone?: "dark" | "light"; set?: number; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || reducedMotion()) return;
    const el = root.current!;
    const move = (e: PointerEvent) => {
      el.style.setProperty("--mx", String((e.clientX / innerWidth - 0.5) * 2));
      el.style.setProperty("--my", String((e.clientY / innerHeight - 0.5) * 2));
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  useGSAP(() => {
    if (reducedMotion()) return;
    gsap.utils.toArray<HTMLElement>("[data-par]").forEach((g, i) => {
      gsap.fromTo(g, { y: -60 * (1 + (i % 3) * 0.6) }, { y: 60 * (1 + (i % 3) * 0.6), ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 } });
    });
  }, { scope: root });
  return (
    <div ref={root} aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden max-md:hidden ${tone === "dark" ? "text-white/25" : "text-ink/25"} ${className}`}>
      {spots.map(([pos, scale, depth], i) => {
        const g = glyphs[(i + set * 3) % glyphs.length];
        return (
          <div key={i} data-par className={`absolute ${pos}`}>
            <div className="floater" style={{ "--d": depth } as React.CSSProperties}>
              <div style={{ scale, animation: `${i % 2 ? "float-a" : "float-b"} ${7 + i}s ease-in-out infinite` }}>{g}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
