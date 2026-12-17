import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  ariaLabel: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export function Logo({
  ariaLabel,
  className,
  imageClassName,
  priority = false,
}: LogoProps) {
  return (
    <Link href="#beranda" aria-label={ariaLabel} className={className}>
      <Image
        src="/logo.webp"
        alt=""
        width={603}
        height={90}
        className={imageClassName}
        priority={priority}
      />
    </Link>
  );
}
