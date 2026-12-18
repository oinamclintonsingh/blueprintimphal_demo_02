import { cn } from "@/lib/utils";
import { AnimatedText } from "./AnimatedText";

interface SectionHeadingProps {
  eyebrow: string;
  lines: string[];
  description?: string;
  as?: "h1" | "h2" | "h3";
  theme?: "light" | "dark";
  align?: "left" | "center";
  italicLastLine?: boolean;
  className?: string;
  headingClassName?: string;
}

export function SectionHeading({
  eyebrow,
  lines,
  description,
  as = "h2",
  theme = "light",
  align = "left",
  italicLastLine = false,
  className,
  headingClassName,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "space-y-5",
        align === "center" && "mx-auto text-center max-w-3xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 text-eyebrow",
          isDark ? "text-copper-light" : "text-copper-accessible",
          align === "center" && "justify-center"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-px w-8",
            isDark ? "bg-copper-light/70" : "bg-copper-accessible/70"
          )}
        />
        <span>{eyebrow}</span>
      </div>

      <AnimatedText
        as={as}
        lines={lines}
        italicLastLine={italicLastLine}
        className={cn(
          "text-display-section font-normal tracking-tight",
          isDark ? "text-offwhite" : "text-charcoal",
          headingClassName
        )}
      />

      {description && (
        <p
          className={cn(
            "max-w-[60ch] text-base leading-relaxed md:text-lg",
            isDark ? "text-beige/90" : "text-stone-accessible",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
