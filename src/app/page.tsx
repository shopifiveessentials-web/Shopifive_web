import AppSection from "@/components/AppSection";
import FaqSection from "@/components/FaqSection";
import FiveSection from "@/components/FiveSection";
import HeroSection from "@/components/HeroSection";
import HowSection from "@/components/HowSection";
import LaunchSection from "@/components/LaunchSection";
import Marquee from "@/components/Marquee";
import SiteFooter from "@/components/SiteFooter";
import TicketSection from "@/components/TicketSection";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <main id="main-content">
        <HeroSection />
        <Marquee />
        <FiveSection />
        <HowSection />
        <TicketSection />
        <AppSection />
        <FaqSection />
        <LaunchSection />
      </main>
      <SiteFooter />
    </>
  );
}
