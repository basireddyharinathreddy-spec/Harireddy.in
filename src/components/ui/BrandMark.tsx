import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  size?: "header" | "footer";
  href?: string;
}

export function BrandMark({ size = "header", href = "/" }: BrandMarkProps) {
  const sizeClasses =
    size === "footer" ? "h-11 w-auto sm:h-12" : "h-12 w-auto sm:h-14";

  const image = (
    <span className="inline-flex items-center">
      <Image
        src="/images/myra-logo.png"
        alt="MYRA Educational Services"
        width={401}
        height={296}
        priority={size === "header"}
        className={`${sizeClasses} object-contain select-none transition-transform duration-300 group-hover:scale-[1.03]`}
      />
    </span>
  );

  if (!href) return image;

  return (
    <Link
      href={href}
      aria-label="MYRA Educational Services — Home"
      className="group inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
    >
      {image}
    </Link>
  );
}
