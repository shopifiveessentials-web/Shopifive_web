import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export function ArrowDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v15" />
      <path d="m6.5 13.5 5.5 5.5 5.5-5.5" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h15" />
      <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function Shield(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 5 5.8v5.4c0 4.4 2.8 7.9 7 9.8 4.2-1.9 7-5.4 7-9.8V5.8L12 3Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </svg>
  );
}

export function TicketIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v1.2a2.8 2.8 0 0 0 0 5.6v2.2a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-2.2a2.8 2.8 0 0 0 0-5.6V7.5Z" />
      <path d="M14 5v2.2M14 10.8v2.4M14 16.8V19" strokeDasharray="1 3" />
    </svg>
  );
}

export function Truck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 6.5h10.5v10H3z" />
      <path d="M13.5 10h4l3 3.2v3.3h-7z" />
      <circle cx="7" cy="17.8" r="1.8" />
      <circle cx="17" cy="17.8" r="1.8" />
    </svg>
  );
}

export function Wallet(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h10A2.5 2.5 0 0 1 19 7.5V9h-3.5a3 3 0 0 0 0 6H19v1.5a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 4 16.5v-9Z" />
      <path d="M15.5 9H20v6h-4.5a3 3 0 0 1 0-6Z" />
      <circle cx="15.8" cy="12" r=".7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Sparkle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c.6 4.7 2.4 6.5 7 7-4.6.5-6.4 2.3-7 7-.6-4.7-2.4-6.5-7-7 4.6-.5 6.4-2.3 7-7Z" />
      <path d="M19 16.5c.2 1.6.8 2.2 2.5 2.5-1.7.3-2.3.9-2.5 2.5-.2-1.6-.8-2.2-2.5-2.5 1.7-.3 2.3-.9 2.5-2.5Z" />
    </svg>
  );
}

export function Star(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3.5Z" />
    </svg>
  );
}

export function Search(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m4 10.5 8-6.5 8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1v-8.5Z" />
    </svg>
  );
}

export function GridIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.8" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c.6-3.5 3.2-5.5 7-5.5s6.4 2 7 5.5" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="8" y="8" width="11" height="11" rx="2.5" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="10" width="14" height="10" rx="2.5" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
      <path d="M12 14v2" />
    </svg>
  );
}

export function AppleLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.49-.12-1.11.45-2.3 1.08-3.05.72-.9 2.01-1.54 3.084-1.52ZM20.94 17.11c-.54 1.24-.8 1.79-1.49 2.88-.96 1.52-2.32 3.42-4.01 3.43-1.5.02-1.88-.98-3.91-.96-2.03.01-2.45.99-3.95.97-1.69-.02-2.98-1.73-3.94-3.25-2.7-4.31-2.99-9.37-1.32-12.06 1.19-1.91 3.06-3.03 4.82-3.03 1.79 0 2.92 1 4.4 1 1.44 0 2.31-1 4.38-1 1.57 0 3.23.85 4.41 2.33-3.88 2.13-3.25 7.67.61 9.68Z" />
    </svg>
  );
}

export function GooglePlayLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594ZM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924Zm12.207 10.065 3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973Zm0 2.067-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21Z" />
    </svg>
  );
}

export function QrMark({ className, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className} {...props}>
      <rect x="4" y="4" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="11" y="11" width="6" height="6" rx="1.5" fill="currentColor" />
      <rect x="40" y="4" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="47" y="11" width="6" height="6" rx="1.5" fill="currentColor" />
      <rect x="4" y="40" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="11" y="47" width="6" height="6" rx="1.5" fill="currentColor" />
      <rect x="31" y="6" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="31" y="16" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="31" y="26" width="5" height="10" rx="1" fill="currentColor" />
      <rect x="40" y="31" width="8" height="5" rx="1" fill="currentColor" />
      <rect x="53" y="31" width="7" height="5" rx="1" fill="currentColor" />
      <rect x="31" y="42" width="7" height="7" rx="1" fill="currentColor" />
      <rect x="43" y="42" width="5" height="5" rx="1" fill="currentColor" />
      <rect x="52" y="41" width="8" height="8" rx="1" fill="currentColor" />
      <rect x="34" y="53" width="7" height="7" rx="1" fill="currentColor" />
      <rect x="46" y="52" width="6" height="8" rx="1" fill="currentColor" />
      <rect x="56" y="53" width="4" height="7" rx="1" fill="currentColor" />
    </svg>
  );
}
