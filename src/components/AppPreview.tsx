"use client";

import type { PointerEvent } from "react";
import { useRef } from "react";
import BrandMark from "./BrandMark";
import {
  GridIcon,
  HomeIcon,
  QrMark,
  Search,
  Shield,
  Sparkle,
  Star,
  TicketIcon,
  UserIcon,
} from "./icons";

export default function AppPreview() {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = wrapRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--ry", `${px * 14}deg`);
    node.style.setProperty("--rx", `${py * -10}deg`);
  };

  const handleLeave = () => {
    const node = wrapRef.current;
    if (!node) return;
    node.style.setProperty("--ry", "-3deg");
    node.style.setProperty("--rx", "2deg");
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="app-tilt relative mx-auto h-[566px] w-full max-w-[440px] sm:h-[660px]"
    >
      {/* soft glow behind phone */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(15,71,42,0.9),rgba(255,85,118,0.08)_48%,transparent_72%)] sm:size-[440px]"
      />

      {/* floating chip */}
      <div className="float-slow absolute left-0 top-1 z-30 flex items-center gap-2 rounded-2xl border border-white/15 bg-ink-soft px-3 py-2 text-paper shadow-[0_14px_30px_rgba(0,0,0,0.35)] sm:top-2 sm:gap-2.5 sm:px-4 sm:py-3">
        <span className="grid size-7 place-items-center rounded-lg bg-forest text-paper sm:size-8 sm:rounded-xl">
          <Shield className="size-4 sm:size-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.72rem] font-bold sm:text-sm">Clear combo price</span>
          <span className="block text-[0.62rem] text-paper/55 sm:text-xs">GST &amp; delivery upfront</span>
        </span>
      </div>

      {/* phone */}
      <div className="phone-float absolute left-1/2 top-1/2 w-[296px]">
        <div className="relative rounded-[3.1rem] bg-[#0b0b0c] p-[10px] shadow-[0_36px_70px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.14)]">
          <div className="relative aspect-[9/19] overflow-hidden rounded-[2.55rem] bg-paper text-ink">
            {/* status bar */}
            <div className="absolute inset-x-0 top-0 z-20 flex h-11 items-center justify-between px-6 pt-1 text-[11px] font-bold">
              <span>9:41</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="flex items-end gap-[2px]">
                  <span className="h-1.5 w-[3px] rounded-sm bg-ink" />
                  <span className="h-2 w-[3px] rounded-sm bg-ink" />
                  <span className="h-2.5 w-[3px] rounded-sm bg-ink" />
                  <span className="h-3 w-[3px] rounded-sm bg-ink" />
                </span>
                <span className="ml-0.5 inline-block h-3 w-5 rounded-[4px] border border-ink/70 p-[2px]">
                  <span className="block h-full w-3/4 rounded-[2px] bg-ink" />
                </span>
              </span>
            </div>
            <div className="absolute left-1/2 top-2.5 z-30 h-[22px] w-[92px] -translate-x-1/2 rounded-full bg-[#0b0b0c]" />

            {/* app content */}
            <div className="flex h-full flex-col overflow-hidden px-5 pb-[70px] pt-12">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-ink/50">Good evening</p>
                  <p className="mt-0.5 font-display text-[1.65rem] font-extrabold leading-[0.98] tracking-[-0.045em]">
                    Find your five.
                  </p>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink ring-1 ring-ink/10">
                  <BrandMark className="h-5 w-auto" />
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-2xl bg-ink/6 px-3.5 py-2 text-[11px] font-medium text-ink/50">
                <Search className="size-4" />
                Search combos
              </div>

              {/* campaign card */}
              <div className="relative mt-3 overflow-hidden rounded-[1.5rem] bg-forest p-3.5 text-paper">
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-10 size-32 rounded-full border-[18px] border-paper/10"
                />
                <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold text-forest-bright">
                  <Sparkle className="size-3" />
                  Launch drop
                </span>
                <p className="mt-2 font-display text-[1.45rem] font-extrabold leading-[0.95] tracking-[-0.04em]">
                  ShopiFive combo
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <p className="whitespace-nowrap text-[10.5px] font-semibold leading-[1.35] text-paper/75">
                    4 primary picks
                    <br />
                    + 1 bonus pick
                  </p>
                  <div className="flex -space-x-2">
                    <span className="grid size-7 place-items-center rounded-full bg-paper text-[9px] font-bold text-ink ring-2 ring-forest">
                      01
                    </span>
                    <span className="grid size-7 place-items-center rounded-full bg-sky text-[9px] font-bold text-ink ring-2 ring-forest">
                      02
                    </span>
                    <span className="grid size-7 place-items-center rounded-full bg-hibiscus text-[9px] font-bold text-white ring-2 ring-forest">
                      03
                    </span>
                    <span className="grid size-7 place-items-center rounded-full bg-peacock text-[9px] font-bold text-ink ring-2 ring-forest">
                      04
                    </span>
                    <span className="grid size-7 place-items-center rounded-full bg-ink text-forest-bright ring-2 ring-forest">
                      <Star className="size-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between">
                <p className="font-display text-[1.05rem] font-bold tracking-[-0.03em]">
                  Curated for you
                </p>
                <span className="text-[10px] font-semibold text-ink/45">Coming soon</span>
              </div>

              <div className="mt-2 flex items-center gap-3 rounded-[1.35rem] border border-ink/8 bg-white/70 p-2.5">
                <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-forest text-paper">
                  <span
                    aria-hidden="true"
                    className="absolute -right-4 -top-4 size-10 rounded-full border-[6px] border-ink/10"
                  />
                  <Sparkle className="size-6" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-[0.95rem] font-bold leading-tight tracking-[-0.03em]">
                    More combos coming
                  </p>
                  <p className="mt-0.5 text-[10px] leading-snug text-ink/55">
                    Fresh four-plus-one drops will land at launch.
                  </p>
                  <span className="mt-1.5 inline-flex rounded-full bg-ink/6 px-2 py-0.5 text-[9px] font-semibold text-ink/60">
                    Revealed in the app
                  </span>
                </div>
              </div>

              {/* ticket wallet preview */}
              <div className="mt-auto flex items-center gap-3 rounded-[1.35rem] bg-ink p-3 text-paper">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-forest-bright">
                  <TicketIcon className="size-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold">Ticket wallet</p>
                  <p className="text-[10px] text-paper/55">Unlocks after verified payment</p>
                </div>
                <QrMark className="size-6 shrink-0 text-paper/45" />
              </div>
            </div>

            {/* tab bar */}
            <div className="absolute inset-x-0 bottom-0 z-20 border-t border-ink/8 bg-paper px-5 pb-4 pt-2.5">
              <div className="flex items-center justify-between px-2 text-ink/40">
                <span className="flex flex-col items-center gap-0.5 text-ink">
                  <HomeIcon className="size-[19px]" />
                  <span className="text-[8px] font-bold">Home</span>
                </span>
                <span className="flex flex-col items-center gap-0.5">
                  <GridIcon className="size-[19px]" />
                  <span className="text-[8px] font-semibold">Combos</span>
                </span>
                <span className="flex flex-col items-center gap-0.5">
                  <TicketIcon className="size-[19px]" />
                  <span className="text-[8px] font-semibold">Tickets</span>
                </span>
                <span className="flex flex-col items-center gap-0.5">
                  <UserIcon className="size-[19px]" />
                  <span className="text-[8px] font-semibold">You</span>
                </span>
              </div>
              <div className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-ink/20" />
            </div>
          </div>
        </div>
      </div>

      {/* floating ticket card */}
      <div className="float-slower absolute bottom-0 right-0 z-30 w-[170px] rounded-2xl bg-paper p-3 text-ink shadow-[0_20px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/40 sm:bottom-3 sm:-right-6 sm:w-[212px] sm:p-4 lg:-right-10">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] font-bold sm:text-[11px]">
            <span className="grid size-5 place-items-center rounded-md bg-ink">
              <BrandMark className="h-3 w-auto" />
            </span>
            Your ticket
          </span>
          <span className="rounded-full bg-peacock/15 px-2 py-0.5 text-[8px] font-bold text-peacock sm:text-[9px]">
            Verified
          </span>
        </div>
        <p className="mt-2.5 whitespace-nowrap font-display text-[0.94rem] font-extrabold leading-none tracking-[-0.04em] sm:mt-3 sm:text-[1.06rem]">
          SHOPIFIVE · 00005
        </p>
        <div className="mt-2.5 flex items-end justify-between gap-3 sm:mt-3">
          <div className="space-y-1 text-[9px] text-ink/55 sm:text-[10px]">
            <p>Order confirmed</p>
            <p>Saved to your wallet</p>
          </div>
          <QrMark className="size-8 shrink-0 text-ink sm:size-10" />
        </div>
        <div className="mt-2.5 border-t border-dashed border-ink/20 pt-2 text-[8px] font-medium text-ink/45 sm:mt-3 sm:text-[9px]">
          Illustrative preview
        </div>
      </div>
    </div>
  );
}
