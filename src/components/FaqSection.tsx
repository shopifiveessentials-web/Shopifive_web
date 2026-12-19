import BrandMark from "./BrandMark";
import { PlusIcon } from "./icons";

const faqs = [
  {
    question: "What exactly is ShopiFive?",
    answer:
      "ShopiFive is a combo-commerce app. Each combo brings together four primary products and one bonus product at a single configured combo price, with applicable GST and delivery charges shown separately before you pay, and doorstep delivery across India.",
  },
  {
    question: "When can I download the app?",
    answer:
      "We are putting the finishing touches on ShopiFive for iOS and Android. The App Store and Google Play links will appear on this page as soon as the apps are live.",
  },
  {
    question: "How much will a combo cost?",
    answer:
      "Combo prices vary by the products inside. The combo price, applicable GST and delivery charges are always shown clearly before you pay. Delivery is not included in the combo price and is charged separately. Actual offers will be listed in the app.",
  },
  {
    question: "Is delivery included in the combo price?",
    answer:
      "No. Delivery costs extra, and the exact delivery charge is shown separately before you pay, along with applicable GST. We plan to deliver across India through India Post and approved courier partners, with tracking updates from dispatch to your door.",
  },
  {
    question: "How do digital tickets work?",
    answer:
      "After your payment is verified on our server, ShopiFive creates one unique digital ticket linked to your order. It includes a serial number, QR verification data and appears in your ticket wallet. The scratch animation is purely visual and never changes eligibility or ticket records.",
  },
  {
    question: "Can I win a prize?",
    answer:
      "Not right now. Random prize mechanics are switched off until the business model receives the appropriate legal approval. If campaigns launch later, their rules, dates and eligible tickets will be clearly published in the app.",
  },
  {
    question: "Where will ShopiFive deliver?",
    answer:
      "We are building for doorstep delivery across India through India Post and approved courier partners, with tracking updates from dispatch to delivery.",
  },
  {
    question: "How will payments be handled?",
    answer:
      "ShopiFive will use Razorpay for payments. Every payment is verified on the server before an order is confirmed or a ticket is generated, so a client-side success message alone never creates a ticket.",
  },
];

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="on-paper grain cv-auto relative isolate overflow-hidden bg-paper-deep py-10 text-ink sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 size-72 rounded-full border-[44px] border-hibiscus/10"
      />
      <div className="relative z-10 mx-auto grid grid-cols-1 max-w-[1320px] gap-6 px-5 sm:gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:px-8">
        <div>
          <span className="eyebrow bg-ink text-paper">Good to know</span>
          <h2 className="mt-3 font-display text-[clamp(1.95rem,8vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.055em] sm:mt-5 sm:leading-[0.93]">
            Good questions,
            <br />
            straight answers.
          </h2>
          <p className="mt-3.5 max-w-[40ch] text-[0.95rem] leading-relaxed text-ink/68 sm:mt-6 sm:text-lg">
            Everything you might be wondering about the five, the tickets and what happens when
            ShopiFive lands on your phone.
          </p>

          <div className="mt-9 hidden max-w-[330px] rotate-[-2deg] items-center gap-4 rounded-[1.6rem] border border-ink/10 bg-paper p-5 shadow-[0_18px_40px_rgba(11,11,12,0.1)] lg:flex">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink">
              <BrandMark className="h-7 w-auto" />
            </span>
            <p className="text-sm font-medium leading-snug text-ink/70">
              More details will land here as launch gets closer.
            </p>
          </div>
        </div>

        <div className="min-w-0">
          <div className="rounded-[1.4rem] border border-ink/10 bg-paper px-4 sm:rounded-[2rem] sm:bg-paper/70 sm:px-8">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                name="shopifive-faq"
                open={index === 0}
                className="faq-item group border-b border-ink/10 last:border-b-0"
              >
                <summary className="flex min-h-[60px] list-none items-center justify-between gap-4 py-4 text-left font-display text-[1.08rem] font-bold leading-tight tracking-[-0.03em] text-ink transition-colors duration-200 hover:text-ink/70 sm:min-h-[72px] sm:gap-5 sm:py-5 sm:text-[1.38rem]">
                  {faq.question}
                  <span className="faq-plus grid size-8 shrink-0 place-items-center rounded-full bg-ink/6 text-ink sm:size-9">
                    <PlusIcon className="size-4 sm:size-[1.1rem]" />
                  </span>
                </summary>
                <div className="faq-answer max-w-[64ch] pb-5 pr-2 text-[0.88rem] leading-relaxed text-ink/68 sm:pb-6 sm:pr-10 sm:text-base">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
