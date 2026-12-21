import Image from "next/image";

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <Image
      src="/logo-openmind-mark.png"
      alt=""
      width={size}
      height={size}
      priority
      className="object-contain transition-[filter] dark:brightness-150 dark:contrast-125 dark:saturate-150"
    />
  );
}
