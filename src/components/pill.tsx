import { ArrowRight, ArrowUp, CalendarDays, MessageSquare } from "lucide-react";

const icons = { arrow: ArrowRight, chat: MessageSquare, up: ArrowUp, book: CalendarDays };
const tones = {
  dark: "bg-ink text-white [&>i]:bg-[#1c1c1c]",
  light: "bg-mist text-ink [&>i]:bg-white",
  signal: "bg-signal text-ink [&>i]:bg-white",
};

/** Pill button + round knob; hover par icon ek taraf se nikal kar doosri se aata hai. */
export function pill(tone: keyof typeof tones) {
  return `magnet group inline-flex h-12 items-center gap-5 rounded-full pl-6 pr-1.5 text-xs font-medium uppercase transition-transform duration-300 hover:scale-[1.04] ${tones[tone]}`;
}
export function Knob({ icon = "arrow" }: { icon?: keyof typeof icons }) {
  const Icon = icons[icon];
  return (
    <i className="relative grid size-9 place-items-center overflow-hidden rounded-full text-current not-italic [.bg-mist_&]:text-ink [.bg-signal_&]:text-ink">
      <Icon className="size-4 transition-transform duration-300 group-hover:translate-x-9" />
      <Icon className="absolute size-4 -translate-x-9 transition-transform duration-300 group-hover:translate-x-0" />
    </i>
  );
}
