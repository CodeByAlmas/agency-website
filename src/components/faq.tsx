import { faqs } from "@/config/content";
import SplitHeading from "./split-heading";
import WaveText from "./wave-text";
import Floaters from "./floaters";

/** Bade type ki list. Row par hover karo toh poori row ulat jaati hai. */
export default function Faq() {
  return (
    <section id="faq" className="relative overflow-hidden bg-white py-28">
      <Floaters tone="light" set={3} />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 md:px-10 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="font-mono text-sm text-slate">faq</p>
          <SplitHeading className="mt-3 text-5xl md:text-7xl">Asked often. Answered plainly.</SplitHeading>
        </div>
        <div className="border-t border-ink">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" className="group relative overflow-hidden border-b border-ink transition-colors duration-300 hover:delay-150 open:bg-ink open:text-white hover:text-white">
              <summary data-cursor="Open" className="relative flex cursor-pointer list-none items-center gap-5 px-2 py-6 md:px-5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="absolute inset-0 -z-0 origin-right scale-x-0 bg-ink transition-[scale] duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:origin-left group-hover:scale-x-100" />
                
                <span className="relative font-mono text-xs opacity-50">{String(i + 1).padStart(2, "0")}</span>
                <span className="display relative flex-1 text-2xl md:text-4xl">{f.q}</span>
                <span aria-hidden className="relative text-3xl transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="relative max-w-xl px-2 pb-8 pl-[3.3rem] opacity-80 md:px-5 md:pl-[4.6rem]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="relative mt-24"><WaveText text="Never miss another customer" /></div>
    </section>
  );
}
