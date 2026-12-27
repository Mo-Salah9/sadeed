import Image from "next/image";

export function Logo({ size = 38, priority = false }: { size?: number; priority?: boolean }) {
  return (
    <span lang="en" dir="ltr" className="xr-logo">
      <Image src="/brand/xrstep.svg" alt="" width={size + 6} height={size} priority={priority} unoptimized />
      XRStep
    </span>
  );
}
