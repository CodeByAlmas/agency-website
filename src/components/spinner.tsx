import { site } from "@/config/site";

export default function Spinner() {
  return (
    <div className="relative grid size-28 place-items-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin-slow_1.6s_linear_infinite]" aria-hidden>
        <circle cx="50" cy="50" r="44" fill="none" stroke="white" strokeWidth="2" strokeDasharray="190 90" />
        <circle cx="94" cy="50" r="5" fill="#ff3b47" />
      </svg>
      <span className="display text-4xl">{site.mark}</span>
    </div>
  );
}
