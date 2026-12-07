import { site } from "@/config/site";

/** Naam chahe jitna lamba ho, poori width mein fit hota hai. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 270" className={`w-full ${className}`} aria-hidden>
      <text x="0" y="210" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="285" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--font-display)" }}>{site.word}</text>
    </svg>
  );
}

/** Har akshar alag: scroll ke saath ek-ek karke neeche se upar aata hai (footer). */
export function WordmarkLetters({ className = "" }: { className?: string }) {
  const chars = [...site.word];
  const slot = 1000 / chars.length;
  return (
    <svg viewBox="0 0 1000 270" className={`w-full ${className}`} role="img" aria-label={site.word}>
      {chars.map((ch, i) => (
        <text key={i} data-letter x={i * slot + slot * 0.02} y="210" textLength={slot * 0.96} lengthAdjust="spacingAndGlyphs" fontSize="285" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--font-display)" }} aria-hidden>{ch}</text>
      ))}
    </svg>
  );
}
