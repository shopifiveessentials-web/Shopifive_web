import ScratchTicket from "./ScratchTicket";
import { Shield, TicketIcon, Wallet } from "./icons";

const features = [
  {
    icon: <Shield className="size-[18px] sm:size-5" />,
    tile: "bg-forest text-paper",
    title: "Verified before it exists",
    copy: "A ticket is generated only after payment is verified on our server, never from a client-side success message.",
  },
  {
    icon: <TicketIcon className="size-[18px] sm:size-5" />,
    tile: "bg-hibiscus text-white",
    title: "One of a kind, every time",
    copy: "Each ticket carries a unique internal ID, a readable serial, QR verification data and its own audit history.",
  },
  {
    icon: <Wallet className="size-[18px] sm:size-5" />,
    tile: "bg-leaf text-paper",
    title: "Made for your wallet",
    copy: "Scratch the foil for the little thrill, then find every ticket, status and campaign detail saved in your wallet.",
  },
];

export default function TicketSection() {
  return (
    <section
      id="ticket"
      className="ticket-bg on-ink grain cv-auto relative isolate overflow-hidden py-10 text-paper sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[42%] top-1/2 size-[540px] -translate-y-1/2 rounded-full border border-dashed border-paper/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-6 size-12 rounded-full border-[6px] border-forest-bright/30 sm:right-10 sm:top-16 sm:size-20 sm:border-[10px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-5 sm:px-6 lg:grid-cols-[0.96fr_1.04fr] lg:gap-x-16 lg:gap-y-7 lg:px-8">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <span className="eyebrow border border-white/15 bg-white/[0.06] text-paper/80">
            The digital ticket
          </span>
          <h2 className="mt-3 font-display text-[clamp(1.95rem,8vw,4.7rem)] font-extrabold leading-[0.95] tracking-[-0.055em] sm:mt-5">
            Your receipt, but make it collectible.
          </h2>
          <p className="mt-3 max-w-[48ch] text-[0.95rem] leading-relaxed text-paper/68 sm:mt-6 sm:text-lg">
            Every verified ShopiFive order unlocks a beautiful digital ticket in your wallet. It is
            proof of purchase, a scratch-to-reveal moment and the key to future campaigns, all in
            one.
          </p>
        </div>

        <div className="relative min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <ScratchTicket />
        </div>

        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <ul className="space-y-3.5 sm:space-y-5">
            {features.map((feature) => (
              <li key={feature.title} className="flex gap-3 sm:gap-4">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-xl sm:size-11 sm:rounded-2xl ${feature.tile}`}
                >
                  {feature.icon}
                </span>
                <div>
                  <h3 className="font-display text-[1.05rem] font-bold leading-tight tracking-[-0.03em] sm:text-[1.25rem]">
                    {feature.title}
                  </h3>
                  <p className="mt-0.5 max-w-[50ch] text-[0.84rem] leading-relaxed text-paper/62 sm:mt-1.5 sm:text-[0.95rem]">
                    {feature.copy}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex max-w-[54ch] items-start gap-2.5 rounded-2xl border border-forest-bright/25 bg-forest/45 p-3.5 sm:mt-8 sm:gap-3 sm:p-5">
            <Shield className="mt-0.5 size-[18px] shrink-0 text-forest-bright sm:size-5" />
            <p className="text-[0.8rem] leading-relaxed text-paper/68 sm:text-sm">
              <strong className="font-semibold text-paper">About prize draws:</strong> random prize
              mechanics are switched off for now. Any future campaign will launch only after legal
              approval, with clear rules, dates and auditable records.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
