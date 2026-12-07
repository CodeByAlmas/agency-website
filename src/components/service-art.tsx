/** Services cards ke liye category ke hisaab se chalte hue graphics. Sab SVG + CSS animation. */
const S = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 400 300" fill="none" className="size-full" aria-hidden>{children}</svg>
);
const stroke = { stroke: "#fff", strokeOpacity: 0.35, strokeWidth: 1.5 } as const;

/** AI Agents: phone call + sound wave + chat bubbles */
function Agents() {
  return (
    <S>
      <rect x="130" y="30" width="140" height="240" rx="26" fill="#0a0a0a" {...stroke} />
      <rect x="170" y="40" width="60" height="8" rx="4" fill="#fff" fillOpacity=".2" />
      <circle cx="200" cy="105" r="26" fill="#22c55e" fillOpacity=".2" /><circle cx="200" cy="105" r="26" stroke="#22c55e" strokeWidth="2" className="origin-center animate-[ping_2s_ease-out_infinite] [transform-box:fill-box]" />
      <path d="M190 97h6l3 7-3 2a14 14 0 0 0 7 7l2-3 7 3v5a3 3 0 0 1-3 3c-11 0-19-8-19-19a3 3 0 0 1 3-3Z" fill="#22c55e" />
      {Array.from({ length: 13 }, (_, i) => <rect key={i} x={150 + i * 8} y={168 - 4} width="4" height="8" rx="2" fill="#38bdf8" className="origin-center animate-[ic-grow_1s_ease-in-out_infinite_alternate] [transform-box:fill-box]" style={{ animationDelay: `${(i % 5) * 0.12}s`, height: 8 + ((i * 7) % 5) * 6 }} />)}
      <rect x="146" y="205" width="90" height="22" rx="11" fill="#fff" fillOpacity=".12" className="animate-[ic-blink_3s_ease-in-out_infinite]" />
      <rect x="170" y="233" width="84" height="22" rx="11" fill="#22c55e" fillOpacity=".7" className="animate-[ic-blink_3s_ease-in-out_infinite] [animation-delay:1.4s]" />
      <g className="animate-[float-a_6s_ease-in-out_infinite]"><rect x="40" y="70" width="64" height="30" rx="15" fill="#38bdf8" /><text x="72" y="90" textAnchor="middle" fontSize="13" fill="#0a0a0a" fontFamily="monospace">namaste</text></g>
      <g className="animate-[float-b_7s_ease-in-out_infinite]"><rect x="300" y="150" width="60" height="30" rx="15" fill="#fbbf24" /><text x="330" y="170" textAnchor="middle" fontSize="13" fill="#0a0a0a" fontFamily="monospace">hello</text></g>
    </S>
  );
}

/** Business Software: dashboard + connected nodes */
function Software() {
  return (
    <S>
      <rect x="40" y="40" width="320" height="220" rx="20" fill="#0a0a0a" {...stroke} />
      <path d="M40 78h320" {...stroke} />
      {[0, 1, 2].map((i) => <circle key={i} cx={62 + i * 14} cy="59" r="4" fill={["#ff5f57", "#febc2e", "#28c840"][i]} />)}
      {[["#a78bfa", 70], ["#fb923c", 110], ["#38bdf8", 90], ["#22c55e", 130]].map(([c, h], i) => (
        <rect key={i} x={64 + i * 38} y={240 - Number(h)} width="24" height={Number(h)} rx="5" fill={String(c)} className="origin-bottom animate-[ic-grow_1.8s_ease-in-out_infinite_alternate] [transform-box:fill-box]" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}><rect x="236" y={100 + i * 34} width="100" height="22" rx="6" fill="#fff" fillOpacity=".08" /><rect x="244" y={108 + i * 34} width={30 + i * 12} height="6" rx="3" fill={["#a78bfa", "#fb923c", "#38bdf8", "#22c55e"][i]} /></g>
      ))}
      <path d="M200 150h36" stroke="#fff" strokeOpacity=".6" strokeWidth="2" strokeDasharray="4 5" className="animate-[dash_1.2s_linear_infinite]" />
    </S>
  );
}

/** Websites and Apps: browser + typing code + cursor */
function Web() {
  return (
    <S>
      <rect x="30" y="40" width="340" height="220" rx="18" fill="#0a0a0a" {...stroke} />
      <path d="M30 76h340" {...stroke} />
      <rect x="90" y="50" width="220" height="16" rx="8" fill="#fff" fillOpacity=".1" /><text x="200" y="62" textAnchor="middle" fontSize="10" fill="#fff" fillOpacity=".6" fontFamily="monospace">yourbrand.com</text>
      <rect x="50" y="92" width="150" height="14" rx="4" fill="#f472b6" className="origin-left animate-[type-line_4s_ease-out_infinite]" />
      <rect x="50" y="116" width="110" height="10" rx="4" fill="#fff" fillOpacity=".4" className="origin-left animate-[type-line_4s_ease-out_infinite] [animation-delay:.4s]" />
      <rect x="50" y="134" width="130" height="10" rx="4" fill="#fff" fillOpacity=".25" className="origin-left animate-[type-line_4s_ease-out_infinite] [animation-delay:.8s]" />
      <rect x="50" y="160" width="76" height="28" rx="14" fill="#38bdf8" />
      <rect x="226" y="92" width="124" height="150" rx="12" fill="#fbbf24" fillOpacity=".9" /><circle cx="288" cy="150" r="30" fill="#0a0a0a" fillOpacity=".2" className="animate-[float-a_5s_ease-in-out_infinite]" />
      <g className="animate-[float-b_5s_ease-in-out_infinite]"><path d="M120 180l0 36 10-9 7 15 6-3-7-15 13-1Z" fill="#fff" stroke="#0a0a0a" /></g>
      <text x="50" y="236" fontSize="12" fill="#22c55e" fontFamily="monospace">{"<Hero />"}</text>
    </S>
  );
}

/** Marketing and Creatives: rising chart + play button + palette */
function Marketing() {
  return (
    <S>
      <rect x="30" y="50" width="200" height="200" rx="18" fill="#0a0a0a" {...stroke} />
      <path d="M50 220l36-40 30 18 40-60 40-36" stroke="#ff3b47" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" className="animate-[draw_3s_ease-in-out_infinite]" />
      {[70, 110, 90, 150].map((h, i) => <rect key={i} x={52 + i * 42} y={226 - h * 0.5} width="22" height={h * 0.5} rx="4" fill="#fff" fillOpacity=".12" />)}
      <g className="animate-[float-a_6s_ease-in-out_infinite]"><rect x="250" y="40" width="110" height="196" rx="18" fill="#ff3b47" /><circle cx="305" cy="124" r="26" fill="#fff" /><path d="M298 112l20 12-20 12Z" fill="#ff3b47" /><rect x="266" y="190" width="78" height="8" rx="4" fill="#fff" fillOpacity=".8" /><rect x="266" y="206" width="52" height="8" rx="4" fill="#fff" fillOpacity=".5" /></g>
      {["#ff3b47", "#fbbf24", "#22c55e", "#38bdf8", "#a78bfa"].map((c, i) => <circle key={c} cx={60 + i * 26} cy="262" r="9" fill={c} className="animate-[ic-lift_2s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.2}s` }} />)}
    </S>
  );
}

export const serviceArt = [Agents, Software, Web, Marketing];
