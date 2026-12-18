import Image from "next/image";

export default function BrandLogo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/logo.png"
      alt="ShopiFive Essentials"
      width={468}
      height={403}
      priority={priority}
      draggable={false}
      className={`w-auto select-none ${className}`}
    />
  );
}
