import { testimonials } from "@/config/content";

/** Sirf asli reviews hone par dikhta hai. */
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="rounded-[40px] bg-mist px-5 py-24">
      <h2 className="display text-center text-4xl md:text-6xl">What clients say</h2>
      <div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4">
        {testimonials.map((t) => (
          <figure key={t.name} className="w-[85vw] max-w-md shrink-0 snap-center rounded-3xl bg-white p-7">
            <blockquote>“{t.quote}”</blockquote>
            <figcaption className="mt-5 font-bold">{t.name}<span className="block text-sm font-normal text-slate">{t.role}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
