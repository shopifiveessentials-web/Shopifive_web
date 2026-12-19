const items = [
  "Curated combos",
  "4 finds + 1 bonus",
  "Razorpay-secured checkout",
  "Digital ticket wallet",
  "Doorstep delivery across India",
  "Launching soon on iOS & Android",
];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex shrink-0 items-center gap-4 sm:gap-8">
          <span className="whitespace-nowrap font-display text-base font-bold tracking-[-0.025em] text-white sm:text-[1.35rem]">
            {item}
          </span>
          <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 sm:size-4" aria-hidden="true">
            <circle cx="5" cy="5" r="2.7" fill="#FFFFFF" />
            <circle cx="19" cy="5" r="2.7" fill="#FFFFFF" />
            <circle cx="12" cy="12" r="3.4" fill="#2FB765" />
            <circle cx="5" cy="19" r="2.7" fill="#FFFFFF" />
            <circle cx="19" cy="19" r="2.7" fill="#FFFFFF" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative z-10 overflow-hidden bg-ink py-3 sm:py-4" aria-hidden="true">
      <div className="marquee relative w-full border-y-2 border-ink bg-forest py-3 text-white sm:py-4">
        <div className="marquee-track">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </div>
  );
}
