import ComboShowcase from "./ComboShowcase";
import { Check, Sparkle, Star } from "./icons";

const notes = [
  { icon: <Sparkle className="size-3.5" />, label: "Curated around a theme" },
  { icon: <Star className="size-3.5" />, label: "Four picks + one bonus" },
  { icon: <Check className="size-3.5" />, label: "GST & delivery shown upfront" },
];

export default function FiveSection() {
  return (
    <section
      id="five"
      className="on-paper grain cv-auto relative isolate overflow-hidden bg-paper py-10 text-ink sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 size-[300px] rounded-full border-[40px] border-forest/15 sm:top-16 sm:size-[420px] sm:border-[56px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-24 hidden size-56 rounded-full border border-dashed border-ink/10 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-12">
          <div>
            <span className="eyebrow bg-ink text-paper">The ShopiFive idea</span>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,7.6vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.055em] sm:mt-5">
              Four finds. One bonus.
              <br />
              <span className="sm:whitespace-nowrap">Zero second-guessing.</span>
            </h2>
          </div>
          <div className="lg:pb-1">
            <p className="max-w-[47ch] text-[0.95rem] leading-relaxed text-ink/70 sm:text-lg">
              Every ShopiFive combo is curated around a moment in your day. You get four genuinely
              useful picks plus a bonus fifth, bundled at one clear combo price and delivered
              together. GST and delivery charges are shown separately before you pay.
            </p>
            <ul className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2.5">
              {notes.map((note) => (
                <li
                  key={note.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-white/55 px-2.5 py-1.5 text-[0.72rem] font-semibold text-ink/75 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm"
                >
                  {note.icon}
                  {note.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 sm:mt-12 lg:mt-16">
          <ComboShowcase />
        </div>
      </div>
    </section>
  );
}
