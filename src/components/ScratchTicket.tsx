"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import BrandMark from "./BrandMark";
import { QrMark, Sparkle } from "./icons";

let markImage: HTMLImageElement | null = null;

function getMarkImage() {
  if (typeof window === "undefined") return null;
  if (!markImage) {
    markImage = new Image();
    markImage.decoding = "async";
    markImage.src = "/images/logo-mark.png";
  }
  return markImage;
}

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 48271) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

const REVEAL_THRESHOLD = 0.42;
const BRUSH_RADIUS = 30;
const BRUSH_SPACING = 7;

let brushCanvas: HTMLCanvasElement | null = null;
let brushBuilt = false;

function getBrush() {
  if (brushBuilt) return brushCanvas;
  brushBuilt = true;
  if (typeof document === "undefined") return null;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(0, 0, 0, 1)");
  gradient.addColorStop(0.56, "rgba(0, 0, 0, 1)");
  gradient.addColorStop(0.8, "rgba(0, 0, 0, 0.55)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  brushCanvas = canvas;
  return canvas;
}

const burstColors = ["#2FB765", "#FF5576", "#14B8A6", "#8FD3FF", "#FFF7EA", "#0F472A"];
const burstParticles = (() => {
  const rand = seeded(73);
  return Array.from({ length: 18 }, (_, index) => {
    const angle = (index / 18) * Math.PI * 2 + (rand() - 0.5) * 0.6;
    const distance = 82 + rand() * 112;
    return {
      x: Math.round(Math.cos(angle) * distance),
      y: Math.round(Math.sin(angle) * distance * 0.78),
      rotation: Math.round((rand() - 0.5) * 280),
      size: 6 + Math.round(rand() * 7),
      color: burstColors[index % burstColors.length],
      delay: Math.round(rand() * 80),
    };
  });
})();

function drawFoil(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(rect.width, 1);
  const h = Math.max(rect.height, 1);

  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, h);

  // Iridescent foil base
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0, "#0F472A");
  base.addColorStop(0.2, "#2FB765");
  base.addColorStop(0.42, "#8FD3FF");
  base.addColorStop(0.6, "#FF5576");
  base.addColorStop(0.8, "#1C9A4A");
  base.addColorStop(1, "#14B8A6");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Soft colour blooms
  const blooms: Array<[number, number, number, string]> = [
    [w * 0.18, h * 0.16, w * 0.55, "rgba(214, 255, 233, 0.78)"],
    [w * 0.88, h * 0.3, w * 0.6, "rgba(143, 211, 255, 0.5)"],
    [w * 0.15, h * 0.84, w * 0.62, "rgba(28, 138, 72, 0.55)"],
    [w * 0.82, h * 0.92, w * 0.6, "rgba(15, 71, 42, 0.7)"],
  ];
  for (const [cx, cy, r, color] of blooms) {
    const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    bloom.addColorStop(0, color);
    bloom.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, w, h);
  }

  // Diagonal sheen bands
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-Math.PI / 7);
  for (let x = -w * 1.6; x < w * 1.6; x += 84) {
    ctx.fillStyle = "rgba(255, 247, 234, 0.12)";
    ctx.fillRect(x, -h * 1.4, 30, h * 2.8);
    ctx.fillStyle = "rgba(11, 11, 12, 0.05)";
    ctx.fillRect(x + 42, -h * 1.4, 12, h * 2.8);
  }
  ctx.restore();

  // Fine foil grain
  const rand = seeded(19);
  for (let i = 0; i < Math.round((w * h) / 460); i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.32)" : "rgba(11,11,12,0.16)";
    ctx.beginPath();
    ctx.arc(x, y, rand() * 1.5 + 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Centre glass plate
  const plateW = Math.min(w - 40, 360);
  const plateH = 224;
  const plateX = (w - plateW) / 2;
  const plateY = (h - plateH) / 2 - 6;
  ctx.save();
  ctx.shadowColor = "rgba(11, 11, 12, 0.3)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = "rgba(11, 11, 12, 0.46)";
  ctx.beginPath();
  ctx.roundRect(plateX, plateY, plateW, plateH, 28);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "rgba(255, 247, 234, 0.38)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(plateX + 0.75, plateY + 0.75, plateW - 1.5, plateH - 1.5, 27);
  ctx.stroke();

  const cx = w / 2;

  // ShopiFive mark
  const mark = getMarkImage();
  if (mark && mark.complete && mark.naturalWidth > 0) {
    const markH = 48;
    const markW = markH * (mark.naturalWidth / mark.naturalHeight);
    ctx.drawImage(mark, cx - markW / 2, plateY + 20, markW, markH);
  }

  // Copy
  const titleSize = Math.max(22, Math.min(34, w * 0.074));
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFF7EA";
  ctx.font = `800 ${titleSize}px "Bricolage Grotesque Variable", "Instrument Sans Variable", system-ui, sans-serif`;
  ctx.fillText("Scratch to reveal", cx, plateY + 126);

  const subSize = Math.max(12, Math.min(16, w * 0.036));
  ctx.fillStyle = "rgba(255, 247, 234, 0.78)";
  ctx.font = `500 ${subSize}px "Instrument Sans Variable", system-ui, sans-serif`;
  ctx.fillText("A peek at your digital ticket", cx, plateY + 164);

  // Footer hints
  ctx.fillStyle = "rgba(255, 247, 234, 0.82)";
  ctx.font = `600 ${Math.max(11, Math.min(14, w * 0.032))}px "Instrument Sans Variable", system-ui, sans-serif`;
  ctx.fillText("Interactive preview · no prize draw", cx, h - 24);

  // Corner chip
  const chipText = "ShopiFive preview";
  ctx.font = `700 12px "Instrument Sans Variable", system-ui, sans-serif`;
  const chipW = ctx.measureText(chipText).width + 24;
  ctx.fillStyle = "rgba(11, 11, 12, 0.62)";
  ctx.beginPath();
  ctx.roundRect(14, 14, chipW, 28, 14);
  ctx.fill();
  ctx.fillStyle = "#FFF7EA";
  ctx.textAlign = "left";
  ctx.fillText(chipText, 26, 29);
}

export default function ScratchTicket() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressFillRef = useRef<HTMLSpanElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);
  const [revealed, setRevealed] = useState(false);
  const revealedRef = useRef(false);
  const activePointerRef = useRef<number | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastScanRef = useRef(0);

  const setReveal = useCallback((value: boolean) => {
    revealedRef.current = value;
    setRevealed(value);
  }, []);

  const setProgressUi = useCallback((fraction: number) => {
    const clamped = Math.max(0, Math.min(1, fraction));
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleX(${clamped})`;
    }
    if (progressLabelRef.current) {
      progressLabelRef.current.textContent = `${Math.round(clamped * 100)}%`;
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    const redraw = () => {
      if (!disposed) drawFoil(canvas);
    };
    redraw();
    const raf = requestAnimationFrame(redraw);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!disposed && !revealedRef.current) drawFoil(canvas);
      });
    }

    const mark = getMarkImage();
    const onMarkLoad = () => {
      if (!disposed && !revealedRef.current) drawFoil(canvas);
    };
    if (mark && !mark.complete) mark.addEventListener("load", onMarkLoad);

    // Tiny off-screen canvas: progress checks stay cheap even on phones.
    const sample = document.createElement("canvas");
    const sampleCtx = sample.getContext("2d", { willReadFrequently: true });

    const finishStroke = () => {
      activePointerRef.current = null;
      lastPointRef.current = null;
      canvas.classList.remove("is-scratching");
    };

    const completeReveal = () => {
      if (revealedRef.current) return;
      finishStroke();
      setReveal(true);
      setProgressUi(1);
      try {
        if (typeof navigator.vibrate === "function") navigator.vibrate(16);
      } catch {
        // Haptics are a progressive enhancement.
      }
    };

    const scanProgress = (force: boolean) => {
      if (revealedRef.current || !sampleCtx) return;
      const now = performance.now();
      if (!force && now - lastScanRef.current < 70) return;
      lastScanRef.current = now;
      const { width, height } = canvas;
      if (!width || !height) return;
      const sw = 72;
      const sh = Math.max(24, Math.round((height / width) * sw));
      if (sample.width !== sw || sample.height !== sh) {
        sample.width = sw;
        sample.height = sh;
      }
      sampleCtx.clearRect(0, 0, sw, sh);
      sampleCtx.drawImage(canvas, 0, 0, sw, sh);
      const data = sampleCtx.getImageData(0, 0, sw, sh).data;
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 4) {
        total += 1;
        if (data[i] < 110) clear += 1;
      }
      const ratio = total ? clear / total : 0;
      setProgressUi(Math.min(1, ratio / REVEAL_THRESHOLD));
      if (ratio >= REVEAL_THRESHOLD) completeReveal();
    };

    const stampLine = (from: { x: number; y: number }, to: { x: number; y: number }) => {
      const brush = getBrush();
      if (!brush) return;
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const distance = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(distance / BRUSH_SPACING));
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        const x = from.x + dx * t;
        const y = from.y + dy * t;
        ctx.drawImage(
          brush,
          x - BRUSH_RADIUS,
          y - BRUSH_RADIUS,
          BRUSH_RADIUS * 2,
          BRUSH_RADIUS * 2,
        );
      }
      ctx.restore();
    };

    const pointFrom = (clientX: number, clientY: number, rect: DOMRect) => ({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });

    const onPointerDown = (event: PointerEvent) => {
      if (revealedRef.current) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (activePointerRef.current !== null) return;
      activePointerRef.current = event.pointerId;
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is a progressive enhancement.
      }
      canvas.classList.add("is-scratching");
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const point = pointFrom(event.clientX, event.clientY, rect);
      lastPointRef.current = point;
      stampLine(point, point);
      lastScanRef.current = 0;
      scanProgress(true);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (revealedRef.current || activePointerRef.current !== event.pointerId) return;
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const native = event as PointerEvent & { getCoalescedEvents?: () => PointerEvent[] };
      const coalesced =
        typeof native.getCoalescedEvents === "function" ? native.getCoalescedEvents() : [];
      const samples = coalesced.length ? coalesced : [event];
      let last = lastPointRef.current;
      for (const sampleEvent of samples) {
        const point = pointFrom(sampleEvent.clientX, sampleEvent.clientY, rect);
        if (last) {
          stampLine(last, point);
        } else {
          stampLine(point, point);
        }
        last = point;
      }
      lastPointRef.current = last;
      scanProgress(false);
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (activePointerRef.current !== event.pointerId) return;
      finishStroke();
      try {
        if (canvas.hasPointerCapture(event.pointerId)) {
          canvas.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore capture release errors.
      }
      scanProgress(true);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerEnd);
    canvas.addEventListener("pointercancel", onPointerEnd);

    const observer = new ResizeObserver(() => {
      if (!disposed && !revealedRef.current) drawFoil(canvas);
    });
    observer.observe(canvas);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      if (mark) mark.removeEventListener("load", onMarkLoad);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerEnd);
      canvas.removeEventListener("pointercancel", onPointerEnd);
    };
  }, [setReveal, setProgressUi]);

  const handleRevealClick = () => {
    canvasRef.current?.classList.remove("is-scratching");
    setReveal(true);
    setProgressUi(1);
    try {
      if (typeof navigator.vibrate === "function") navigator.vibrate(16);
    } catch {
      // Haptics are a progressive enhancement.
    }
  };

  const handleReset = () => {
    const canvas = canvasRef.current;
    activePointerRef.current = null;
    lastPointRef.current = null;
    lastScanRef.current = 0;
    if (canvas) {
      canvas.classList.remove("is-scratching");
      drawFoil(canvas);
    }
    setProgressUi(0);
    setReveal(false);
  };

  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div className="relative">
        <div
          className={`ticket-shadow relative overflow-hidden rounded-[1.4rem] bg-paper text-ink sm:rounded-[2rem] ${
            revealed ? "ticket-reveal-pop" : ""
          }`}
        >
          <div className="h-2 w-full bg-[linear-gradient(90deg,#0F472A_0_28%,#FF5576_28%_52%,#1C9A4A_52%_76%,#14B8A6_76%_100%)] sm:h-3" />

          <div className="relative px-4 pb-3.5 pt-4 sm:px-8 sm:pb-5 sm:pt-7">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-[0.7rem] bg-ink sm:size-9 sm:rounded-xl">
                  <BrandMark className="h-4.5 w-auto sm:h-6" />
                </span>
                <span className="truncate font-display text-[0.94rem] font-extrabold tracking-[-0.04em] sm:text-xl">
                  ShopiFive Ticket
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink/6 px-2 py-1 text-[0.6rem] font-semibold text-ink/70 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs">
                <Sparkle className="size-3 sm:size-3.5" />
                <span className="sm:hidden">Preview</span>
                <span className="hidden sm:inline">Demo preview</span>
              </span>
            </div>

            <div className="mt-3.5 sm:mt-7">
              <p className="text-[0.68rem] font-medium text-ink/55 sm:text-sm">Ticket serial</p>
              <p className="mt-1 whitespace-nowrap font-display text-[1.35rem] font-extrabold leading-none tracking-[-0.05em] sm:text-[2.4rem]">
                SHOPIFIVE · 00005
              </p>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-4">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-ink/45 sm:text-xs">
                  Order
                </p>
                <p className="mt-0.5 text-[0.78rem] font-semibold text-ink sm:mt-1 sm:text-base">
                  Demo order · SH-1024
                </p>
              </div>
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-ink/45 sm:text-xs">
                  Status
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-ink sm:mt-1 sm:text-base">
                  <span className="size-2 rounded-full bg-leaf-bright" aria-hidden="true" />
                  Payment verified
                </p>
              </div>
            </div>

            <div className="relative my-3.5 border-t-2 border-dashed border-ink/15 sm:my-6">
              <span
                aria-hidden="true"
                className="absolute -left-[26px] top-1/2 size-5 -translate-y-1/2 rounded-full bg-ink sm:-left-[44px] sm:size-6"
              />
              <span
                aria-hidden="true"
                className="absolute -right-[26px] top-1/2 size-5 -translate-y-1/2 rounded-full bg-ink sm:-right-[44px] sm:size-6"
              />
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="grid size-[56px] shrink-0 place-items-center rounded-xl bg-white p-2 ring-1 ring-ink/10 sm:size-[84px] sm:rounded-2xl sm:p-2.5">
                <QrMark className="size-full text-ink" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-[0.95rem] font-bold tracking-[-0.03em] sm:text-xl">
                  Scan to verify
                </p>
                <p className="mt-0.5 text-[0.7rem] leading-snug text-ink/60 sm:mt-1 sm:text-sm sm:leading-relaxed">
                  One unique ticket, linked to one verified order and stored in your wallet.
                </p>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="mt-3.5 h-5 w-full rounded-sm opacity-80 sm:mt-6 sm:h-8"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #0B0B0C 0 2px, transparent 2px 5px, #0B0B0C 5px 8px, transparent 8px 11px, #0B0B0C 11px 12px, transparent 12px 16px)",
              }}
            />

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[0.6rem] font-medium text-ink/50 sm:mt-4 sm:text-xs">
              <span>Issued only after server-side payment verification</span>
              <span>Preview only · no prize draw</span>
            </div>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          draggable={false}
          onContextMenu={(event) => event.preventDefault()}
          className={`scratch-canvas absolute inset-0 z-10 h-full w-full cursor-crosshair touch-none select-none rounded-[1.4rem] [-webkit-touch-callout:none] transition duration-500 ease-out sm:rounded-[2rem] ${
            revealed ? "pointer-events-none scale-[1.02] opacity-0" : "opacity-100"
          }`}
        />

        {revealed ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[1.4rem] sm:rounded-[2rem]"
          >
            {burstParticles.map((particle, index) => (
              <span
                key={index}
                className="ticket-burst-dot absolute left-1/2 top-1/2 rounded-full shadow-[0_2px_6px_rgba(11,11,12,0.25)]"
                style={
                  {
                    width: particle.size,
                    height: particle.size,
                    background: particle.color,
                    "--dx": `${particle.x}px`,
                    "--dy": `${particle.y}px`,
                    "--rot": `${particle.rotation}deg`,
                    "--delay": `${particle.delay}ms`,
                  } as CSSProperties
                }
              />
            ))}
            <span className="ticket-shine absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(100deg,transparent_12%,rgba(255,255,255,0.5)_50%,transparent_88%)]" />
          </div>
        ) : null}
      </div>

      <div className="mt-3.5 flex items-center gap-3 sm:mt-4" aria-hidden="true">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper/12">
          <span
            ref={progressFillRef}
            className="block h-full w-full origin-left scale-x-0 rounded-full bg-[linear-gradient(90deg,#2FB765,#14B8A6,#FF5576)] transition-transform duration-150 ease-out"
          />
        </div>
        <span
          ref={progressLabelRef}
          className="w-9 shrink-0 text-right text-[0.68rem] font-semibold tabular-nums text-paper/55 sm:text-xs"
        >
          0%
        </span>
      </div>

      <div className="mt-2.5 flex flex-col items-center justify-between gap-2.5 sm:mt-3.5 sm:flex-row">
        <p
          className="text-center text-[0.78rem] text-paper/65 sm:text-left sm:text-sm"
          aria-live="polite"
        >
          {revealed
            ? "There it is — your ticket, ready for the wallet."
            : "Swipe or drag across the foil to scratch — or use the button."}
        </p>
        {revealed ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full border border-paper/25 px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-200 hover:border-forest-bright hover:text-forest-bright sm:w-auto"
          >
            Scratch again
          </button>
        ) : (
          <button
            type="button"
            onClick={handleRevealClick}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
          >
            Reveal ticket
          </button>
        )}
      </div>
    </div>
  );
}
