import { AppleLogo, GooglePlayLogo } from "./icons";

export default function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3 ${className}`}
    >
      <div
        role="note"
        aria-label="App Store — link coming soon"
        className="flex min-h-[58px] items-center gap-3 rounded-[1.1rem] border border-white/15 bg-white/[0.06] px-3.5 py-2.5 sm:min-h-[68px] sm:min-w-[200px] sm:gap-3.5 sm:rounded-[1.25rem] sm:px-4 sm:py-3"
      >
        <AppleLogo className="size-6 shrink-0 text-paper sm:size-7" />
        <span className="flex flex-col">
          <span className="font-display text-[1.08rem] font-bold leading-none tracking-[-0.03em] text-paper sm:text-[1.2rem]">
            App Store
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[0.68rem] font-semibold text-forest-bright sm:mt-1.5 sm:text-xs">
            <span className="size-1.5 rounded-full bg-forest-bright" aria-hidden="true" />
            Link coming soon
          </span>
        </span>
      </div>
      <div
        role="note"
        aria-label="Google Play — link coming soon"
        className="flex min-h-[58px] items-center gap-3 rounded-[1.1rem] border border-white/15 bg-white/[0.06] px-3.5 py-2.5 sm:min-h-[68px] sm:min-w-[200px] sm:gap-3.5 sm:rounded-[1.25rem] sm:px-4 sm:py-3"
      >
        <GooglePlayLogo className="size-5 shrink-0 text-paper sm:size-6" />
        <span className="flex flex-col">
          <span className="font-display text-[1.08rem] font-bold leading-none tracking-[-0.03em] text-paper sm:text-[1.2rem]">
            Google Play
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[0.68rem] font-semibold text-forest-bright sm:mt-1.5 sm:text-xs">
            <span className="size-1.5 rounded-full bg-forest-bright" aria-hidden="true" />
            Link coming soon
          </span>
        </span>
      </div>
    </div>
  );
}
