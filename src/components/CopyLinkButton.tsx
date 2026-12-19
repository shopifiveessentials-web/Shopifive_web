"use client";

import { useEffect, useRef, useState } from "react";
import { Check, CopyIcon } from "./icons";

export default function CopyLinkButton() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timer.current) clearTimeout(timer.current);
    try {
      const url = `${window.location.origin}${window.location.pathname}`;
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement("textarea");
        input.value = url;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(input);
        if (!ok) throw new Error("copy failed");
      }
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timer.current = setTimeout(() => setStatus("idle"), 2600);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-paper/25 px-5 py-3 text-sm font-semibold text-paper transition-colors duration-200 hover:border-forest-bright hover:text-forest-bright"
      >
        {status === "copied" ? <Check className="size-4 text-forest-bright" /> : <CopyIcon className="size-4" />}
        {status === "copied" ? "Link copied" : "Copy this page link"}
      </button>
      <span className="min-h-5 text-xs text-paper/55" aria-live="polite">
        {status === "copied"
          ? "Send it to a friend who loves a good five."
          : status === "error"
            ? "Couldn't copy automatically — copy the address bar instead."
            : "Share the countdown while the store links are on their way."}
      </span>
    </div>
  );
}
