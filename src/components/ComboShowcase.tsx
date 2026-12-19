import { Check, Sparkle, Star } from "./icons";

const primarySlots = [
  { number: "01", tile: "bg-forest text-paper" },
  { number: "02", tile: "bg-sky text-ink" },
  { number: "03", tile: "bg-hibiscus text-white" },
  { number: "04", tile: "bg-peacock text-ink" },
];

const points = ["4 primary picks", "1 bonus pick", "GST & delivery shown upfront"];

export default function ComboShowcase() {
  return (
    <div className="grid grid-cols-1 gap-4 rounded-[1.6rem] border border-ink/10 bg-white/60 p-4 sm:gap-6 sm:rounded-[2rem] sm:p-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:p-9">
      {/* Concept combo visual */}
      <div className="relative overflow-hidden rounded-[1.25rem] bg-paper-deep p-4 sm:rounded-[1.75rem] sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full border-[26px] border-forest/20 sm:size-64 sm:border-[36px]"
        />

        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[0.7rem] font-semibold text-forest-bright sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm">
            <Sparkle className="size-3.5 sm:size-4" />
            Concept combo
          </span>
          <span className="rounded-full bg-paper px-3 py-1.5 text-[0.7rem] font-semibold text-ink shadow-sm sm:px-3.5 sm:py-2 sm:text-sm">
            4 + 1
          </span>
        </div>

        <div className="relative mt-5 sm:mt-8">
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {primarySlots.map((slot) => (
              <div
                key={slot.number}
                className={`relative aspect-square overflow-hidden rounded-[0.9rem] shadow-[0_10px_22px_rgba(11,11,12,0.1)] sm:rounded-[1.4rem] ${slot.tile}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-4 -top-4 size-14 rounded-full border-[10px] border-current opacity-15 sm:size-20 sm:border-[14px]"
                />
                <span className="absolute inset-0 grid place-items-center font-display text-[1.55rem] font-extrabold tracking-[-0.06em] sm:text-[2.6rem]">
                  {slot.number}
                </span>
                <span className="absolute bottom-1.5 left-2 text-[0.5rem] font-bold uppercase tracking-[0.1em] opacity-70 sm:bottom-3 sm:left-3 sm:text-[0.62rem]">
                  Pick
                </span>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center gap-3 rounded-[0.9rem] bg-ink px-3.5 py-3 text-paper shadow-[0_12px_26px_rgba(11,11,12,0.2)] sm:mt-3 sm:rounded-[1.4rem] sm:px-5 sm:py-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-paper sm:size-10">
              <Star className="size-4 sm:size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-[0.95rem] font-bold leading-tight tracking-[-0.03em] sm:text-lg">
                + 1 bonus pick
              </p>
              <p className="text-[0.65rem] text-paper/55 sm:text-xs">The fifth, on the house</p>
            </div>
            <span className="font-display text-xl font-extrabold tracking-[-0.05em] text-forest-bright sm:text-2xl">
              05
            </span>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="min-w-0 px-1 sm:px-0">
        <h3 className="font-display text-[1.55rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[2.3rem]">
          Five picks.
          <br />
          One simple combo.
        </h3>
        <p className="mt-2.5 max-w-[44ch] text-[0.9rem] leading-relaxed text-ink/70 sm:mt-4 sm:text-[1.02rem]">
          Four primary picks and one bonus pick, curated around a theme and bundled at a single
          clear combo price. Applicable GST and delivery charges are shown separately before you
          pay. The actual products in each drop stay under wraps until launch.
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[0.82rem] font-semibold text-ink/80 sm:mt-6 sm:gap-x-5 sm:text-[0.95rem]">
          {points.map((point) => (
            <li key={point} className="inline-flex items-center gap-1.5 sm:gap-2">
              <span className="grid size-[18px] place-items-center rounded-full bg-ink text-forest-bright sm:size-5">
                <Check className="size-3 sm:size-3.5" />
              </span>
              {point}
            </li>
          ))}
        </ul>

        <p className="mt-4 border-t border-ink/10 pt-3 text-[0.72rem] leading-relaxed text-ink/50 sm:mt-6 sm:pt-4 sm:text-xs">
          Concept combo layout shown for illustration. Real drops, contents, prices and
          availability will live in the app.
        </p>
      </div>
    </div>
  );
}
