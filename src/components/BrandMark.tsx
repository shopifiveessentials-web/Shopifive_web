import Image from "next/image";

export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/logo-mark.png"
      alt=""
      width={240}
      height={206}
      draggable={false}
      aria-hidden="true"
      className={`select-none object-contain ${className}`}
    />
  );
}
