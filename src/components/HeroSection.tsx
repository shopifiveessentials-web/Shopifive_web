import type { CSSProperties } from "react";
import HeroCanvas from "./HeroCanvas";
import SiteHeader from "./SiteHeader";
import {
  AppleLogo,
  ArrowDown,
  ArrowRight,
  Check,
  GooglePlayLogo,
  Sparkle,
  TicketIcon,
} from "./icons";

const trustPoints = ["4 picks + 1 bonus", "GST shown upfront", "Delivery across India"];

export default function HeroSection() {
  return (
    <section id="top" className="hero-bg on-ink relative isolate overflow-hidden text-paper">
      <SiteHeader />
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 bottom-[-14rem] hidden select-none font-display text-[34rem] font-extrabold leading-none text-paper/[0.028] sm:block"
        aria-hidden="true"
      >
        5
      </div>
      <div
        className="pointer-events-none absolute right-[38%] top-24 hidden size-24 rounded-full border border-forest-bright/25 lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 px-5 pb-10 pt-[92px] sm:px-6 sm:pb-16 sm:pt-[116px] lg:min-h-[100svh] lg:grid-cols-[1.04fr_0.96fr] lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:px-8 lg:pb-16 lg:pt-[128px]">
        {/* Status, headline, intro */}
        <div className="relative z-10 lg:col-start-1 lg:row-start-1">
          <span className="eyebrow hero-rise border border-forest-bright/30 bg-forest/45 text-[0.72rem] text-forest-bright sm:text-[0.8rem]">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest-bright opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-forest-bright" />
            </span>
            Launching soon on iOS &amp; Android
          </span>

          <h1
            className="hero-rise mt-3 font-display text-[clamp(2.55rem,12.2vw,6.35rem)] font-extrabold leading-[0.88] tracking-[-0.06em] sm:mt-6 sm:text-[clamp(3.2rem,7.4vw,6.35rem)]"
            style={{ "--d": "60ms" } as CSSProperties}
          >
            Five picks.
            <br />
            One brilliant
            <br />
            <span className="inline-flex items-end text-forest-bright">price.</span>
          </h1>

          <p
            className="hero-rise mt-3 max-w-[53ch] text-[0.95rem] leading-relaxed text-paper/72 sm:mt-6 sm:text-xl"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Four must-have finds and one bonus surprise, boxed together at one clear combo price —
            GST and delivery charges shown upfront, with a digital ticket in your wallet after
            every verified payment.
          </p>
        </div>

        {/* 3D visual */}
        <div className="hero-canvas-wrap relative mx-auto mt-5 h-[280px] w-full max-w-[440px] sm:mt-8 sm:h-[500px] sm:max-w-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-[620px] lg:self-center">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/10"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[102%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-paper/[0.07]"
          />

          <HeroCanvas />

          <div className="pointer-events-none absolute right-0 top-0 z-20 flex items-center gap-2 rounded-2xl border border-white/15 bg-ink-soft/95 px-2.5 py-1.5 text-paper shadow-[0_12px_26px_rgba(0,0,0,0.35)] sm:right-2 sm:top-4 sm:gap-2.5 sm:px-4 sm:py-3">
            <span className="grid size-6 place-items-center rounded-lg bg-forest text-paper sm:size-8 sm:rounded-xl">
              <Sparkle className="size-3.5 sm:size-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.7rem] font-bold sm:text-sm">4 picks + 1 bonus</span>
              <span className="block text-[0.6rem] text-paper/55 sm:text-xs">
                in every ShopiFive combo
              </span>
            </span>
          </div>

          <div className="pointer-events-none absolute bottom-0 left-0 z-20 flex items-center gap-2 rounded-2xl border border-white/15 bg-ink-soft/95 px-2.5 py-1.5 text-paper shadow-[0_12px_26px_rgba(0,0,0,0.35)] sm:bottom-4 sm:left-2 sm:gap-3 sm:px-4 sm:py-3">
            <span className="grid size-6 place-items-center rounded-lg bg-hibiscus text-white sm:size-9 sm:rounded-xl">
              <TicketIcon className="size-3.5 sm:size-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.7rem] font-bold sm:text-sm">Ticket unlocked</span>
              <span className="block text-[0.6rem] text-paper/55 sm:text-xs">
                after verified payment
              </span>
            </span>
          </div>

          <span className="pointer-events-none absolute bottom-1 right-0 z-20 hidden items-center gap-2 rounded-full border border-white/10 bg-ink/70 px-3.5 py-2 text-xs font-medium text-paper/60 sm:inline-flex lg:bottom-6 lg:right-3">
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 11V6.5a1.5 1.5 0 0 1 3 0V10" />
              <path d="M11 10V8.5a1.5 1.5 0 0 1 3 0V10" />
              <path d="M14 10.5V9.5a1.5 1.5 0 0 1 3 0V14a5 5 0 0 1-5 5h-1.5a5 5 0 0 1-3.9-1.9L4 13.6a1.6 1.6 0 0 1 2.4-2.1L8 13" />
            </svg>
            Move to spin
          </span>
        </div>

        {/* CTAs, store note, trust */}
        <div className="relative z-10 mt-8 sm:mt-10 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start lg:pt-12">
          <div
            className="hero-rise flex flex-col gap-2.5 min-[350px]:flex-row min-[350px]:items-center sm:gap-3"
            style={{ "--d": "180ms" } as CSSProperties}
          >
            <a
              href="#five"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-4 py-3 text-[0.9rem] font-bold text-paper shadow-[0_12px_26px_rgba(15,71,42,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#17633c] min-[350px]:w-auto min-[350px]:flex-1 sm:min-h-[50px] sm:flex-none sm:px-6 sm:text-base"
            >
              See what&apos;s inside
              <ArrowDown className="size-[1.05rem]" />
            </a>
            <a
              href="#how"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-paper/22 bg-white/[0.04] px-4 py-3 text-[0.9rem] font-semibold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:border-paper/45 hover:bg-white/[0.08] min-[350px]:w-auto min-[350px]:flex-1 sm:min-h-[50px] sm:flex-none sm:px-6 sm:text-base"
            >
              How it works
              <ArrowRight className="size-[1.05rem]" />
            </a>
          </div>

          <div
            className="hero-rise mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.75rem] text-paper/55 sm:mt-5 sm:gap-x-3 sm:text-sm"
            style={{ "--d": "240ms" } as CSSProperties}
          >
            <span className="inline-flex items-center gap-1.5">
              <AppleLogo className="size-[14px] text-paper/70" />
              App Store
            </span>
            <span className="h-3 w-px bg-paper/20" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <GooglePlayLogo className="size-[12px] text-paper/70" />
              Google Play
            </span>
            <span className="text-forest-bright">links coming soon</span>
          </div>

          <ul
            className="hero-rise mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/10 pt-3.5 text-[0.76rem] font-medium text-paper/75 sm:mt-8 sm:gap-x-6 sm:gap-y-2 sm:pt-6 sm:text-sm"
            style={{ "--d": "300ms" } as CSSProperties}
          >
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-1.5 sm:gap-2">
                <span className="grid size-[18px] place-items-center rounded-full bg-forest text-paper ring-1 ring-forest-bright/25 sm:size-5">
                  <Check className="size-3 sm:size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
