"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import BrandLogo from "./BrandLogo";
import { CloseIcon, MenuIcon } from "./icons";

const links = [
  { href: "#five", label: "The five" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#ticket", label: "Ticket" },
  { href: "#app", label: "The app" },
  { href: "#faq", label: "FAQ" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [open]);

  const menu = open ? (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[200] flex h-[100dvh] w-full flex-col overflow-hidden bg-ink text-paper"
    >
      <div className="mx-auto flex w-full max-w-[1320px] shrink-0 items-center justify-between gap-4 px-5 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="inline-flex shrink-0 items-center"
          aria-label="ShopiFive Essentials — back to top"
        >
          <BrandLogo className="h-[66px] sm:h-[82px] lg:h-[88px]" />
        </a>
        <button
          type="button"
          className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-paper transition-all duration-200 hover:border-white/35 hover:bg-white/10 active:scale-95"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <div className="menu-scroll mx-auto flex w-full max-w-[1320px] flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-8 lg:px-8">
        <nav aria-label="Menu" className="flex w-full max-w-[680px] flex-col">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[52px] items-center justify-between border-b border-white/10 py-3 font-display text-[1.4rem] font-bold tracking-[-0.03em] text-paper sm:min-h-[58px] sm:py-3.5 sm:text-[1.9rem]"
            >
              {link.label}
              <span className="size-2 rounded-full bg-marigold" aria-hidden="true" />
            </a>
          ))}
          <a
            href="#launch"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-marigold px-5 py-3 text-[0.95rem] font-bold text-ink sm:mt-6 sm:min-h-[54px] sm:py-3.5"
          >
            <span className="size-2 rounded-full bg-ink" aria-hidden="true" />
            Launching soon
          </a>
        </nav>
      </div>
    </div>
  ) : null;

  return (
    <>
      <div className="absolute inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 pt-4 sm:px-6 sm:pt-5 lg:px-8">
          <a
            href="#top"
            className="relative inline-flex shrink-0 items-center"
            aria-label="ShopiFive Essentials — back to top"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(47,183,101,0.24),rgba(255,179,32,0.08)_45%,transparent_72%)]"
            />
            <BrandLogo
              priority
              className="relative h-[66px] drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)] sm:h-[82px] lg:h-[88px]"
            />
          </a>

          <button
            type="button"
            className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-paper transition-all duration-200 hover:border-white/35 hover:bg-white/10 active:scale-95"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon className="size-5" />
          </button>
        </div>
      </div>

      {menu && typeof document !== "undefined" ? createPortal(menu, document.body) : null}
    </>
  );
}
