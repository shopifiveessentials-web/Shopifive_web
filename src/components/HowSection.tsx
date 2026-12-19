import { LockIcon, Sparkle, TicketIcon, Truck } from "./icons";

const steps = [
  {
    number: "01",
    title: "Pick your combo",
    copy: "Browse curated drops built around a theme. Every combo holds four primary picks and one bonus find.",
    footnote: "4 + 1 in every drop",
    icon: <Sparkle className="size-5 sm:size-6" />,
    tile: "bg-forest text-paper",
    dot: "bg-forest-bright",
  },
  {
    number: "02",
    title: "Pay securely",
    copy: "Check out with Razorpay. Combo price, applicable GST and delivery charges are shown separately in rupees before you pay.",
    footnote: "Razorpay-secured checkout",
    icon: <LockIcon className="size-5 sm:size-6" />,
    tile: "bg-sky text-ink",
    dot: "bg-sky",
  },
  {
    number: "03",
    title: "Unlock your ticket",
    copy: "Once payment is verified on our server, a unique digital ticket lands in your wallet with a serial and QR.",
    footnote: "Verified server-side",
    icon: <TicketIcon className="size-5 sm:size-6" />,
    tile: "bg-hibiscus text-white",
    dot: "bg-hibiscus",
  },
  {
    number: "04",
    title: "Unbox the five",
    copy: "We pack, dispatch and track your combo to your doorstep anywhere in India with India Post and approved couriers.",
    footnote: "Tracked doorstep delivery",
    icon: <Truck className="size-5 sm:size-6" />,
    tile: "bg-leaf text-paper",
    dot: "bg-leaf-bright",
  },
];

export default function HowSection() {
  return (
    <section
      id="how"
      className="on-ink grain cv-auto relative isolate overflow-hidden bg-ink py-10 text-paper sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8rem] top-[-6rem] size-[440px] rounded-full bg-[radial-gradient(circle,rgba(28,138,72,0.28),transparent_66%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10rem] left-[-8rem] size-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,85,118,0.12),transparent_68%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3.5 sm:gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-14">
          <div>
            <span className="eyebrow border border-white/15 bg-white/[0.06] text-paper/80">
              How it works
            </span>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,7.8vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.055em] sm:mt-5">
              From tap to doorstep,
              <br />
              in four easy steps.
            </h2>
          </div>
          <p className="max-w-[44ch] text-[0.95rem] leading-relaxed text-paper/65 sm:text-lg lg:pb-1">
            No confusing bundles or hidden charges. One thoughtful flow takes you
            from &ldquo;that looks good&rdquo; to a box of five at your door.
          </p>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-12 sm:grid-cols-2 sm:gap-4 xl:mt-16 xl:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="group">
              <article className="relative flex h-full gap-3.5 rounded-[1.25rem] border border-white/10 bg-white/[0.045] p-3.5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.075] sm:flex-col sm:gap-0 sm:rounded-[1.9rem] sm:p-6">
                <div className="flex shrink-0 flex-col items-center justify-between gap-2 sm:flex-row sm:items-start">
                  <span
                    className={`grid size-10 place-items-center rounded-xl sm:size-12 sm:rounded-2xl ${step.tile}`}
                  >
                    {step.icon}
                  </span>
                  <span className="hidden font-display text-[2.8rem] font-extrabold leading-none tracking-[-0.07em] text-paper/12 sm:block">
                    {step.number}
                  </span>
                </div>

                <div className="min-w-0 flex-1 sm:flex sm:flex-col">
                  <h3 className="font-display text-[1.12rem] font-bold leading-[1.1] tracking-[-0.035em] sm:mt-6 sm:text-[1.55rem] sm:leading-[1.05]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[0.84rem] leading-snug text-paper/65 sm:mt-2.5 sm:text-[0.95rem] sm:leading-relaxed">
                    {step.copy}
                  </p>

                  <div className="mt-2.5 sm:mt-auto sm:pt-4">
                    <p className="flex items-start gap-1.5 border-t border-white/10 pt-2 text-[0.7rem] font-semibold leading-snug text-paper/80 sm:items-center sm:gap-2 sm:pt-3.5 sm:text-[0.82rem]">
                      <span
                        className={`mt-[0.28rem] size-1.5 shrink-0 rounded-full sm:mt-0 sm:size-2 ${step.dot}`}
                        aria-hidden="true"
                      />
                      {step.footnote}
                    </p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
