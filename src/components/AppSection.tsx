import AppPreview from "./AppPreview";
import StoreBadges from "./StoreBadges";
import { Shield, Sparkle, TicketIcon, Truck } from "./icons";

const appFeatures = [
  {
    icon: <Sparkle className="size-5" />,
    tile: "bg-forest text-paper",
    title: "Curated combos",
    copy: "Browse four-plus-one drops made for everyday moments.",
  },
  {
    icon: <TicketIcon className="size-5" />,
    tile: "bg-hibiscus text-white",
    title: "Ticket wallet",
    copy: "Scratch, store and verify every digital ticket in one place.",
  },
  {
    icon: <Shield className="size-5" />,
    tile: "bg-sky text-ink",
    title: "Secure checkout",
    copy: "Razorpay payments, verified server-side before confirmation.",
  },
  {
    icon: <Truck className="size-5" />,
    tile: "bg-peacock text-ink",
    title: "Order tracking",
    copy: "Follow every box from packed to out for delivery.",
  },
];

export default function AppSection() {
  return (
    <section
      id="app"
      className="on-paper grain cv-auto relative isolate overflow-hidden bg-paper py-10 text-ink sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grain on-ink relative isolate overflow-hidden rounded-[1.75rem] bg-ink px-5 py-8 text-paper shadow-[0_30px_70px_rgba(0,0,0,0.28)] sm:rounded-[3rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-[-8rem] size-[420px] rounded-full bg-[radial-gradient(circle,rgba(28,138,72,0.32),transparent_66%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-[-4rem] size-[440px] rounded-full bg-[radial-gradient(circle,rgba(15,71,42,0.9),transparent_68%)]"
          />

          <div className="relative z-10 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-[0.97fr_1.03fr] lg:gap-x-8 lg:gap-y-6">
            <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
              <span className="eyebrow border border-white/15 bg-white/[0.06] text-paper/80">
                The ShopiFive app
              </span>
              <h2 className="mt-3 font-display text-[clamp(2rem,8vw,4.25rem)] font-extrabold leading-[0.94] tracking-[-0.055em] sm:mt-5">
                The whole experience, in your pocket.
              </h2>
              <p className="mt-3.5 max-w-[46ch] text-[0.95rem] leading-relaxed text-paper/68 sm:mt-6 sm:text-lg">
                From discovering a combo to scratching your ticket and tracking the delivery, every
                step is built to feel quick, clear and a little bit delightful.
              </p>
            </div>

            <div className="relative min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
              <AppPreview />
              <p className="mt-1 text-center text-[0.7rem] text-paper/40 sm:text-xs">
                Illustrative app preview. Features and content may evolve before launch.
              </p>
            </div>

            <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
              <ul className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 sm:gap-y-6">
                {appFeatures.map((feature) => (
                  <li key={feature.title} className="flex gap-3">
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-xl sm:size-10 sm:rounded-[0.9rem] ${feature.tile}`}
                    >
                      {feature.icon}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.05rem] font-bold leading-tight tracking-[-0.025em] sm:text-[1.12rem]">
                        {feature.title}
                      </h3>
                      <p className="mt-0.5 text-[0.82rem] leading-snug text-paper/60 sm:mt-1 sm:text-sm sm:leading-relaxed">
                        {feature.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-5 sm:mt-8 sm:pt-7">
                <p className="mb-2.5 text-[0.8rem] font-medium text-paper/55 sm:mb-3 sm:text-sm">
                  Coming soon to iOS and Android
                </p>
                <StoreBadges />
                <p className="mt-2.5 text-[0.72rem] leading-relaxed text-paper/45 sm:mt-3 sm:text-xs">
                  Store links will be added here as soon as the apps go live.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
