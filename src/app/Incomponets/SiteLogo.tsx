import Image from "next/image";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  size?: number;
  className?: string;
  rounded?: "full" | "lg" | "none";
};

const SiteLogo = ({
  size = 40,
  className,
  rounded = "full",
}: SiteLogoProps) => {
  const roundedClass =
    rounded === "full"
      ? "rounded-full"
      : rounded === "lg"
        ? "rounded-lg"
        : "rounded-none";

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden bg-[#0a1628]",
        roundedClass,
        className
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src="/img/logo-cropped.png"
        alt="Nitin Verma"
        fill
        sizes={`${size}px`}
        quality={100}
        priority={size <= 48}
        className="object-contain object-center p-1"
      />
    </div>
  );
};

export default SiteLogo;
