import BrandMark from "./BrandMark";
import { ArrowRight, Check, Shield, Star } from "./icons";

const promises = [
  "GST shown separately and upfront",
  "Delivery included in the checkout breakdown",
  "Payments verified server-side before your order is confirmed",
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="on-marigold grain cv-auto relative isolate overflow-hidden bg-marigold py-10 text-ink sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-10 size-[360px] rounded-full border-[52px] border-paper/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-[-5rem] size-[380px] rounded-full bg-paper/15"
      />

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-7 px-5 sm:px-6 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16 lg:px-8">
        <div>
          <span className="eyebrow bg-ink text-marigold">Pricing, minus the mystery</span>
          <h2 className="mt-3 font-display text-[clamp(2rem,8.4vw,4.9rem)] font-extrabold leading-[0.94] tracking-[-0.058em] sm:mt-5">
            One combo.
            <br />
            One clear total.
          </h2>
          <p className="mt-3 max-w-[46ch] text-[0.95rem] leading-relaxed text-ink/75 sm:mt-6 sm:text-lg">
            The price you see is the price you pay. Combo price, applicable GST and delivery are
            laid out before checkout, so there is nothing lurking at the end.
          </p>

          <ul className="mt-4 space-y-2 sm:mt-7 sm:space-y-3.5">
            {promises.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[0.86rem] font-medium text-ink/85 sm:gap-3 sm:text-[1.02rem]"
              >
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-marigold sm:size-6">
                  <Check className="size-3 sm:size-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a
            href="#ticket"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 text-[0.88rem] font-bold text-ink transition-colors duration-200 hover:bg-ink hover:text-paper sm:mt-8 sm:text-[0.95rem]"
          >
            See how the digital ticket works
            <ArrowRight className="size-4" />
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] px-1 sm:px-0">
          <div
            className="absolute -top-3 right-1 z-20 grid size-[72px] rotate-6 place-items-center rounded-full bg-ink text-center text-paper shadow-[0_14px_30px_rgba(11,11,12,0.3)] ring-4 ring-marigold sm:-right-5 sm:-top-6 sm:size-[118px]"
            aria-hidden="true"
          >
            <span className="flex flex-col items-center gap-0.5 sm:gap-1">
              <Star className="size-3.5 text-marigold sm:size-5" />
              <span className="font-display text-[0.74rem] font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-[1.18rem]">
                No
                <br />
                surprises
              </span>
            </span>
          </div>

          <div className="relative rounded-[1.5rem] bg-paper p-4 pt-5 text-ink shadow-[0_22px_50px_rgba(70,38,0,0.22)] ring-1 ring-ink/10 sm:rounded-[2rem] sm:p-9 sm:pt-10">
            <div className="flex items-center gap-2.5 pr-16">
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-ink sm:size-9">
                <BrandMark className="h-5 w-auto sm:h-6" />
              </span>
              <span className="font-display text-[1.05rem] font-extrabold tracking-[-0.04em] sm:text-xl">
                Example bill
              </span>
              <span className="hidden rounded-full bg-ink/6 px-3 py-1.5 text-xs font-semibold text-ink/60 sm:inline-flex">
                Illustrative
              </span>
            </div>

            <div className="mt-4 border-b border-ink/10 pb-3.5 sm:mt-8 sm:pb-6">
              <p className="font-display text-[1.3rem] font-bold leading-tight tracking-[-0.035em] sm:text-[1.7rem]">
                Shopi5 combo
              </p>
              <p className="mt-0.5 text-xs text-ink/55 sm:mt-1 sm:text-sm">
                4 primary picks + 1 bonus pick
              </p>
            </div>

            <dl className="divide-y divide-ink/8 py-0.5 text-[0.9rem] sm:py-2 sm:text-[1.02rem]">
              <div className="flex items-baseline justify-between gap-4 py-2.5 sm:py-3.5">
                <dt className="font-medium text-ink/80">Combo price</dt>
                <dd className="font-display text-[1.05rem] font-bold tabular-nums sm:text-xl">₹200</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5 sm:py-3.5">
                <dt className="font-medium text-ink/80">
                  GST <span className="text-xs font-normal text-ink/45 sm:text-sm">(illustrative)</span>
                </dt>
                <dd className="font-display text-[1.05rem] font-bold tabular-nums sm:text-xl">₹10</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5 sm:py-3.5">
                <dt className="font-medium text-ink/80">Delivery</dt>
                <dd className="font-display text-[1.05rem] font-bold text-leaf sm:text-xl">Included</dd>
              </div>
            </dl>

            <div className="mt-2 flex items-center justify-between gap-3 rounded-[1.1rem] bg-ink px-4 py-3 text-paper sm:rounded-[1.35rem] sm:px-6 sm:py-5">
              <div>
                <p className="text-[0.7rem] font-medium text-paper/60 sm:text-sm">You pay</p>
                <p className="font-display text-[0.92rem] font-bold sm:text-[1.05rem]">
                  All five, delivered
                </p>
              </div>
              <p className="font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.05em] tabular-nums sm:text-[3rem]">
                ₹210
              </p>
            </div>

            <p className="mt-3.5 flex items-start gap-2 text-[0.72rem] leading-relaxed text-ink/55 sm:mt-5 sm:gap-2.5 sm:text-sm">
              <Shield className="mt-0.5 size-4 shrink-0 text-ink/60" />
              Example pricing only. Actual combo prices, GST and delivery will be shown clearly in
              the app before you pay.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
