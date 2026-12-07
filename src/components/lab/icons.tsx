/**
 * Demo tabs ke apne icons (duotone). `currentColor` = lines, `var(--accent)` = highlight.
 * Animation tab ke hover/selected par chalti hai (.lab-tab, globals.css).
 */
const a = "var(--accent)";
const Svg = ({ children, c }: { children: React.ReactNode; c: string }) => (
  <svg style={{ "--accent": c } as React.CSSProperties} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-10" aria-hidden>{children}</svg>
);

export const CallingIcon = () => (
  <Svg c="#22c55e">
    <path d="M12 7h6l3 9-4.5 3a24 24 0 0 0 11.5 11.5l3-4.5 9 3v6c0 2.200-1.800 4-4 4C20 39 8 27 8 11c0-2.200 1.800-4 4-4Z" fill={a} fillOpacity=".25" />
    <path className="ic-blink" style={{ stroke: a }} d="M29 12a8 8 0 0 1 7 7" />
    <path className="ic-blink [animation-delay:.25s]" style={{ stroke: a }} d="M30 5a15 15 0 0 1 13 13" />
  </Svg>
);
export const AgentIcon = () => (
  <Svg c="#38bdf8">
    <rect x="9" y="14" width="30" height="25" rx="8" fill={a} fillOpacity=".25" />
    <path d="M24 14V8M4 24v7M44 24v7" /><circle cx="24" cy="6" r="2.500" fill={a} stroke={a} />
    <circle className="ic-blink" cx="18" cy="25" r="3" fill={a} stroke="none" /><circle className="ic-blink" cx="30" cy="25" r="3" fill={a} stroke="none" />
    <path d="M18 33h12" />
  </Svg>
);
export const AutomationIcon = () => (
  <Svg c="#fbbf24">
    <path className="ic-flow" style={{ stroke: a }} strokeDasharray="4 5" d="M14 12h14a8 8 0 0 1 0 16H20a8 8 0 0 0 0 16h14" transform="translate(0 -4)" />
    <circle cx="10" cy="8" r="5" fill={a} fillOpacity=".25" /><rect x="33" y="35" width="10" height="10" rx="3" fill={a} fillOpacity=".25" />
    <path d="m26 17-7 8h6l-3 7 9-9h-6Z" fill={a} />
  </Svg>
);
export const CrmIcon = () => (
  <Svg c="#a78bfa">
    <path d="M6 8h36L29 24v14l-10 4V24Z" fill={a} fillOpacity=".25" />
    <circle className="ic-drop" cx="19" cy="14" r="2.500" fill={a} stroke="none" />
    <circle className="ic-drop [animation-delay:.3s]" cx="29" cy="14" r="2.500" fill={a} stroke="none" />
  </Svg>
);
export const ErpIcon = () => (
  <Svg c="#fb923c">
    <path d="m24 5 17 9-17 9-17-9Z" className="ic-lift" fill={a} fillOpacity=".5" />
    <path d="m7 24 17 9 17-9M7 33l17 9 17-9" />
  </Svg>
);
export const WebIcon = () => (
  <Svg c="#f472b6">
    <rect x="5" y="8" width="38" height="32" rx="6" /><path d="M5 17h38M11 12.500h.100M16 12.500h.100" />
    <path className="ic-blink" style={{ stroke: a }} d="m18 24-5 5 5 5M30 24l5 5-5 5M26 22l-4 14" />
  </Svg>
);
export const MarketingIcon = () => (
  <Svg c="#ff3b47">
    {[[8, 30], [20, 22], [32, 14]].map(([x, y], i) => <rect key={x} className="ic-grow" style={{ animationDelay: `${i * 0.15}s` }} x={x} y={y} width="8" height={42 - y} rx="2.500" fill={a} fillOpacity={0.3 + i * 0.3} />)}
    <path d="m7 20 12-9 7 4 14-10M33 5h7v7" />
  </Svg>
);
export const CreativeIcon = () => (
  <Svg c="#2dd4bf">
    <rect x="7" y="9" width="28" height="33" rx="5" fill={a} fillOpacity=".25" />
    <path d="m7 34 9-9 8 8 4-4 7 7" /><circle cx="16" cy="18" r="3" />
    <path className="ic-turn" fill={a} stroke={a} d="m38 4 2.500 6.500L47 13l-6.500 2.500L38 22l-2.500-6.500L29 13l6.500-2.500Z" />
  </Svg>
);
