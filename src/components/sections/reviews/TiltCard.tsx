import type { ComponentPropsWithoutRef } from "react";
import { resolveMotion, type MotionOwnProps } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

/**
 * Review card with a CSS-only hover lift (this used to track the pointer with
 * framer-motion springs, which kept a client bundle on the Reviews page for a
 * barely-visible 10deg tilt).
 */
export function TiltCard({ children, ...props }: ComponentPropsWithoutRef<"div"> & MotionOwnProps) {
  const m = resolveMotion(props);
  return (
    <div
      {...m.rest}
      style={m.style}
      className={cn(
        "transition-[translate,scale,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-brand-rose/50 hover:shadow-[0_25px_60px_-20px_rgba(225,148,159,0.45)]",
        m.className,
      )}
    >
      {children}
    </div>
  );
}
