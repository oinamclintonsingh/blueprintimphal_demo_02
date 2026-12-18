import Image from "next/image";
import { cn } from "@/lib/utils";

interface BlueprintLogoProps {
  tone?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
  size?: "nav" | "footer";
}

export function BlueprintLogo({
  tone = "dark",
  showSubtitle = false,
  className,
  size = "nav",
}: BlueprintLogoProps) {
  const isLight = tone === "light";
  const src = isLight
    ? "/images/brand/blueprint-logo-light.png"
    : "/images/brand/blueprint-logo-dark.png";

  return (
    <span className={cn("inline-flex flex-col items-start", className)}>
      <Image
        src={src}
        alt="Blueprint Imphal"
        width={1840}
        height={538}
        priority={size === "nav"}
        className={cn(
          "w-auto object-contain",
          size === "footer" ? "h-11 sm:h-12" : "h-9 sm:h-10"
        )}
      />
      {showSubtitle && (
        <span
          className={cn(
            "mt-2 font-sans text-[0.65rem] font-medium tracking-[0.28em] uppercase",
            isLight ? "text-beige/80" : "text-stone-accessible"
          )}
        >
          Designs and Build
        </span>
      )}
    </span>
  );
}
