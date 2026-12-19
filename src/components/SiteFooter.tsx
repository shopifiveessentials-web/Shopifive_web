import BrandLogo from "./BrandLogo";

const exploreLinks = [
  { href: "#five", label: "The five" },
  { href: "#how", label: "How it works" },
  { href: "#ticket", label: "Digital ticket" },
  { href: "#app", label: "The app" },
  { href: "#faq", label: "FAQ" },
];

export default function SiteFooter() {
  return (
    <footer className="on-ink relative overflow-hidden border-t border-white/10 bg-ink text-paper">
      <div className="mx-auto max-w-[1320px] px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.45fr_0.8fr_1fr] lg:gap-16">
          <div>
            <a href="#top" className="inline-flex items-center" aria-label="ShopiFive Essentials — back to top">
              <BrandLogo className="h-[62px] sm:h-[72px]" />
            </a>
            <p className="mt-4 max-w-[38ch] text-[0.92rem] leading-relaxed text-paper/60 sm:mt-5 sm:text-[0.98rem]">
              Four finds, one bonus, one clear combo price. A new way to shop curated combos, coming
              soon to iOS and Android.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-display text-sm font-bold text-paper/85">Explore</p>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm md:grid-cols-1">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-7 items-center text-paper/60 transition-colors duration-200 hover:text-forest-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-sm font-bold text-paper/85">At launch</p>
            <ul className="mt-3.5 space-y-2.5 text-sm text-paper/60">
              <li>
                App Store <span className="text-forest-bright">— link coming soon</span>
              </li>
              <li>
                Google Play <span className="text-forest-bright">— link coming soon</span>
              </li>
              <li>Payments powered by Razorpay</li>
              <li>Delivery with India Post &amp; courier partners</li>
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-3 border-t border-white/10 pt-5 text-[0.7rem] leading-relaxed text-paper/45 sm:text-xs lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <p className="shrink-0">© 2026 ShopiFive. All rights reserved.</p>
          <p className="max-w-[76ch] lg:text-right">
            ShopiFive is preparing for launch. Combo contents, prices, tickets and app screens shown
            on this page are illustrative until the app goes live. GST and delivery charges are
            shown separately before payment. Random prize mechanics are disabled pending legal
            approval.
          </p>
        </div>
      </div>
    </footer>
  );
}
