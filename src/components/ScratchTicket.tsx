"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

function drawFoil(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.5 : 2);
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
  base.addColorStop(0, "#FFB320");
  base.addColorStop(0.28, "#FF7B54");
  base.addColorStop(0.52, "#FF5576");
  base.addColorStop(0.76, "#1C9A4A");
  base.addColorStop(1, "#14B8A6");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Soft colour blooms
  const blooms: Array<[number, number, number, string]> = [
    [w * 0.18, h * 0.16, w * 0.55, "rgba(255, 236, 170, 0.75)"],
    [w * 0.88, h * 0.3, w * 0.6, "rgba(143, 211, 255, 0.5)"],
    [w * 0.15, h * 0.84, w * 0.62, "rgba(28, 138, 72, 0.55)"],
    [w * 0.82, h * 0.92, w * 0.6, "rgba(255, 179, 32, 0.7)"],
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
  const chipText = "Shopi5 preview";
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
  const [revealed, setRevealed] = useState(false);
  const revealedRef = useRef(false);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const movesRef = useRef(0);

  const setReveal = useCallback((value: boolean) => {
    revealedRef.current = value;
    setRevealed(value);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;

    const redraw = () => {
      if (!disposed) drawFoil(canvas);
    };

    redraw();
    const raf = requestAnimationFrame(redraw);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!revealedRef.current && !disposed) drawFoil(canvas);
      });
    }

    const mark = getMarkImage();
    const onMarkLoad = () => {
      if (!revealedRef.current && !disposed) drawFoil(canvas);
    };
    if (mark && !mark.complete) mark.addEventListener("load", onMarkLoad);

    const observer = new ResizeObserver(() => {
      if (disposed || revealedRef.current) return;
      drawFoil(canvas);
    });
    observer.observe(canvas);

    const pointFromEvent = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const checkProgress = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx || revealedRef.current) return;
      const { width, height } = canvas;
      if (!width || !height) return;
      const data = ctx.getImageData(0, 0, width, height).data;
      let clear = 0;
      let total = 0;
      const step = Math.max(8, Math.round(Math.min(width, height) / 34));
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          total += 1;
          if (data[(y * width + x) * 4 + 3] < 40) clear += 1;
        }
      }
      if (total > 0 && clear / total > 0.46) {
        setReveal(true);
      }
    };

    const scratch = (from: { x: number; y: number } | null, to: { x: number; y: number }) => {
      const ctx = canvas.getContext("2d");
      if (!ctx || revealedRef.current) return;
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 44;
      ctx.strokeStyle = "rgba(0, 0, 0, 1)";
      ctx.beginPath();
      const start = from ?? to;
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(to.x, to.y, 25, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 1)";
      ctx.fill();
      ctx.restore();
      movesRef.current += 1;
      if (movesRef.current % 6 === 0) checkProgress();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (revealedRef.current) return;
      drawingRef.current = true;
      movesRef.current = 0;
      const point = pointFromEvent(event);
      lastPointRef.current = point;
      scratch(null, point);
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is a progressive enhancement.
      }
      canvas.classList.add("is-scratching");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!drawingRef.current || revealedRef.current) return;
      const point = pointFromEvent(event);
      scratch(lastPointRef.current, point);
      lastPointRef.current = point;
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!drawingRef.current) return;
      drawingRef.current = false;
      lastPointRef.current = null;
      canvas.classList.remove("is-scratching");
      try {
        if (canvas.hasPointerCapture(event.pointerId)) {
          canvas.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore capture release errors.
      }
      checkProgress();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      if (mark) mark.removeEventListener("load", onMarkLoad);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, [setReveal]);

  const handleReset = () => {
    const canvas = canvasRef.current;
    if (canvas) drawFoil(canvas);
    movesRef.current = 0;
    setReveal(false);
  };

  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      <div className="relative">
        <div className="ticket-shadow relative overflow-hidden rounded-[1.4rem] bg-paper text-ink sm:rounded-[2rem]">
          <div className="h-2 w-full bg-[linear-gradient(90deg,#FFB320_0_28%,#FF5576_28%_52%,#1C9A4A_52%_76%,#14B8A6_76%_100%)] sm:h-3" />

          <div className="relative px-4 pb-3.5 pt-4 sm:px-8 sm:pb-5 sm:pt-7">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 sm:gap-2.5">
                <span className="grid size-8 place-items-center rounded-[0.7rem] bg-ink sm:size-9 sm:rounded-xl">
                  <BrandMark className="h-5 w-auto sm:h-6" />
                </span>
                <span className="font-display text-[1.02rem] font-extrabold tracking-[-0.04em] sm:text-xl">
                  Shopi5 Ticket
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-ink/6 px-2 py-1 text-[0.6rem] font-semibold text-ink/70 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs">
                <Sparkle className="size-3 sm:size-3.5" />
                Demo preview
              </span>
            </div>

            <div className="mt-3.5 sm:mt-7">
              <p className="text-[0.68rem] font-medium text-ink/55 sm:text-sm">Ticket serial</p>
              <p className="mt-1 font-display text-[1.55rem] font-extrabold leading-none tracking-[-0.05em] sm:text-[2.7rem]">
                SHOPI5 · 00005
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
          className={`absolute inset-0 z-10 h-full w-full cursor-crosshair touch-pan-y rounded-[1.4rem] transition-opacity duration-500 sm:rounded-[2rem] ${
            revealed ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        />
      </div>

      <div className="mt-3.5 flex flex-col items-center justify-between gap-2.5 sm:mt-5 sm:flex-row">
        <p className="text-center text-[0.78rem] text-paper/65 sm:text-left sm:text-sm" aria-live="polite">
          {revealed
            ? "There it is — your ticket, ready for the wallet."
            : "Drag across the foil to scratch, or use the button."}
        </p>
        {revealed ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full border border-paper/25 px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-200 hover:border-marigold hover:text-marigold sm:w-auto"
          >
            Scratch again
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setReveal(true)}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full bg-marigold px-5 py-2.5 text-sm font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
          >
            Reveal ticket
          </button>
        )}
      </div>
    </div>
  );
}
