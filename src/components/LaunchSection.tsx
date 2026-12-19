import BrandLogo from "./BrandLogo";
import BrandMark from "./BrandMark";
import CopyLinkButton from "./CopyLinkButton";
import StoreBadges from "./StoreBadges";

export default function LaunchSection() {
  return (
    <section
      id="launch"
      className="on-ink grain cv-auto relative isolate overflow-hidden bg-ink py-14 text-paper sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_58%_at_50%_48%,rgba(28,138,72,0.3),transparent_68%),radial-gradient(ellipse_34%_38%_at_18%_86%,rgba(255,85,118,0.14),transparent_68%),radial-gradient(ellipse_36%_40%_at_86%_14%,rgba(15,71,42,0.9),transparent_66%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-paper/10 sm:size-[920px]"
      />
      <BrandMark className="pointer-events-none absolute left-1/2 top-1/2 size-[320px] -translate-x-1/2 -translate-y-1/2 opacity-[0.055] sm:size-[620px]" />

      {/* Floating decorative objects */}
      <div
        aria-hidden="true"
        className="float-slow pointer-events-none absolute left-[7%] top-[22%] hidden size-20 rounded-full bg-[radial-gradient(circle_at_32%_28%,#2a7a4e_0%,#0F472A_48%,#062e1a_100%)] shadow-[0_24px_50px_rgba(0,0,0,0.35)] lg:block"
      />
      <div
        aria-hidden="true"
        className="float-slower pointer-events-none absolute right-[8%] top-[24%] hidden size-24 rotate-12 rounded-[2rem] bg-[radial-gradient(circle_at_30%_25%,#9AF5E8_0%,#14B8A6_50%,#0A6F68_100%)] shadow-[0_24px_50px_rgba(0,0,0,0.35)] lg:block"
      />
      <div
        aria-hidden="true"
        className="float-slower pointer-events-none absolute bottom-[18%] left-[12%] hidden size-24 rounded-full border-[18px] border-hibiscus shadow-[0_24px_50px_rgba(0,0,0,0.3)] lg:block"
      />
      <div
        aria-hidden="true"
        className="float-slow pointer-events-none absolute bottom-[20%] right-[11%] hidden size-16 rotate-[-14deg] rounded-[1.25rem] bg-[radial-gradient(circle_at_30%_25%,#E4DCFF_0%,#8FD3FF_50%,#4E8FE0_100%)] shadow-[0_24px_50px_rgba(0,0,0,0.35)] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[980px] px-5 text-center lg:px-8">
        <BrandLogo className="mx-auto h-[76px] sm:h-[104px]" />
        <span className="eyebrow mt-5 border border-forest-bright/30 bg-forest/45 text-[0.72rem] text-forest-bright sm:mt-7 sm:text-[0.8rem]">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest-bright opacity-70 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-forest-bright" />
          </span>
          Launching soon on iOS &amp; Android
        </span>

        <h2 className="mt-5 font-display text-[clamp(2.85rem,11.5vw,7.4rem)] font-extrabold leading-[0.87] tracking-[-0.068em] sm:mt-6">
          Five is
          <br />
          <span className="text-forest-bright">on its way.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-[54ch] text-[0.98rem] leading-relaxed text-paper/70 sm:mt-7 sm:text-xl">
          Be first in line when ShopiFive lands. The moment the App Store and Google Play links go
          live, they will appear right here.
        </p>

        <StoreBadges className="mx-auto mt-7 max-w-[420px] justify-center sm:mt-9" />

        <div className="mt-6 sm:mt-7">
          <CopyLinkButton />
        </div>
      </div>
    </section>
  );
}
