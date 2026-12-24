import type { ComponentPropsWithoutRef } from "react";
import { resolveMotion, type MotionOwnProps } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

type GlassCardProps = ComponentPropsWithoutRef<"div"> &
  MotionOwnProps & {
    strong?: boolean;
    glow?: boolean;
    hover?: boolean;
  };

export function GlassCard({ strong = false, glow = false, hover = true, className, children, ...props }: GlassCardProps) {
  const m = resolveMotion({ ...props, className });
  return (
    <div
      {...m.rest}
      style={m.style}
      className={cn(
        strong ? "glass-strong" : "glass",
        glow && "glow-border",
        "relative rounded-3xl p-6 transition-all duration-500 sm:p-8",
        hover &&
          "hover:-translate-y-1.5 hover:border-brand-rose/50 hover:shadow-[0_25px_60px_-20px_rgba(225,148,159,0.45)]",
        m.className,
      )}
    >
      {children}
    </div>
  );
}
