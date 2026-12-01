"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  reverse?: boolean;
  fast?: boolean;
  separator?: string;
  variant?: "ink" | "lime" | "magenta" | "cream" | "grape";
}

const variantStyles: Record<NonNullable<MarqueeProps["variant"]>, string> = {
  ink: "bg-ink text-cream",
  lime: "bg-lime text-ink",
  magenta: "bg-magenta text-cream",
  cream: "bg-cream text-ink",
  grape: "bg-grape text-cream",
};

export function Marquee({
  items,
  className,
  reverse,
  fast,
  separator = "✦",
  variant = "ink",
}: MarqueeProps) {
  const animClass = fast
    ? "animate-marquee-fast"
    : reverse
    ? "animate-marquee-reverse"
    : "animate-marquee";

  const loop = [...items, ...items];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-y-2 border-ink py-3 md:py-4",
        variantStyles[variant],
        className
      )}
    >
      <div className={cn("flex w-max whitespace-nowrap", animClass)}>
        {loop.map((item, i) => (
          <span
            key={i}
            className="font-display text-2xl md:text-4xl uppercase tracking-tight px-4 flex items-center gap-4"
          >
            <span>{item}</span>
            <span className="opacity-60 text-xl md:text-2xl">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
