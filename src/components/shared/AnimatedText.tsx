"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  immediate?: boolean;
  baseDelay?: number;
  italicLastLine?: boolean;
}

export function AnimatedText({
  lines,
  as = "h2",
  className,
  lineClassName,
  immediate = false,
  baseDelay = 0.08,
  italicLastLine = false,
}: AnimatedTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={cn(className)}>
      {lines.map((line, index) => {
        const isItalic = italicLastLine && index === lines.length - 1;
        if (shouldReduceMotion) {
          return (
            <span
              key={line + index}
              className={cn("block", isItalic && "italic font-normal", lineClassName)}
            >
              {line}
              {index < lines.length - 1 ? <span className="sr-only"> </span> : null}
            </span>
          );
        }

        const motionProps = immediate
          ? {
              initial: { opacity: 0, y: "42%" },
              animate: { opacity: 1, y: "0%" },
            }
          : {
              initial: { opacity: 0, y: "42%" },
              whileInView: { opacity: 1, y: "0%" },
              viewport: { once: true, amount: "some" as const },
            };

        return (
          <span key={line + index} className="block overflow-hidden py-[0.04em]">
            <motion.span
              {...motionProps}
              transition={{
                duration: 0.78,
                delay: baseDelay + index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "block will-change-transform",
                isItalic && "italic font-normal",
                lineClassName
              )}
            >
              {line}
              {index < lines.length - 1 ? <span className="sr-only"> </span> : null}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
