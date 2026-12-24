/**
 * Zero-JS stand-in for the small slice of framer-motion this site used:
 * `initial` + `whileInView` entrance reveals and simple `whileHover` lifts.
 *
 * It is intentionally NOT a client component, so pages that only used
 * framer-motion for entrance animations can render on the server and ship no
 * hydration cost. The reveal itself is CSS (`.reveal` in globals.css, driven by
 * `animation-timeline: view()`); unsupported browsers just show the content.
 */
import type { ComponentPropsWithoutRef, CSSProperties, ElementType, ReactElement } from "react";
import { cn } from "@/lib/utils";

type Values = {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number;
  scaleX?: number;
  scaleY?: number;
  rotate?: number;
};

export type MotionOwnProps = {
  initial?: Values | false;
  whileInView?: Values;
  whileHover?: Values;
  // Accepted for source compatibility, ignored (CSS handles the effect).
  whileTap?: unknown;
  animate?: unknown;
  exit?: unknown;
  viewport?: unknown;
  transition?: { delay?: number; duration?: number; [k: string]: unknown };
};

type MotionProps<T extends ElementType> = MotionOwnProps & ComponentPropsWithoutRef<T>;

function hoverClasses(h?: Values) {
  if (!h) return "";
  const out: string[] = [];
  if (h.y !== undefined && h.y < 0) out.push(`hover:-translate-y-${Math.min(Math.round(Math.abs(h.y) / 4), 3) || 1}`);
  if (h.scale !== undefined && h.scale > 1) out.push("hover:scale-[1.02]");
  return out.join(" ");
}

const hasTransition = (c?: string) => !!c && /(^|\s)transition/.test(c);

// Tailwind needs literal class names, so list the ones hoverClasses can emit.
// hover:-translate-y-1 hover:-translate-y-2 hover:-translate-y-3 hover:scale-[1.02]

/** Splits motion-style props into plain `className` / `style` (+ the remaining DOM props). */
export function resolveMotion<P extends MotionOwnProps & { className?: string; style?: CSSProperties }>(props: P) {
  const {
    initial,
    whileInView,
    whileHover,
    transition,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    whileTap,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    animate,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    exit,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    viewport,
    className,
    style,
    ...rest
  } = props;

  const vars: Record<string, string | number> = {};
  let reveal = false;
  if (initial && whileInView) {
    reveal = true;
    if (initial.opacity !== undefined) vars["--r-o"] = initial.opacity;
    if (initial.x) vars["--r-x"] = `${initial.x}px`;
    if (initial.y) vars["--r-y"] = `${initial.y}px`;
    const sx = initial.scaleX ?? initial.scale;
    const sy = initial.scaleY ?? initial.scale;
    if (sx !== undefined) vars["--r-sx"] = sx;
    if (sy !== undefined) vars["--r-sy"] = sy;
    // Stagger: a delay can't apply to a scroll timeline, so shift the range a
    // little instead (capped so the element still finishes in view).
    const delay = typeof transition?.delay === "number" ? transition.delay : 0;
    if (delay > 0) vars["--r-start"] = `${Math.min(Math.round(delay * 40), 24)}%`;
  }

  return {
    rest,
    className: cn(
      reveal && "reveal",
      hoverClasses(whileHover),
      whileHover && !hasTransition(className) && "transition-all duration-300",
      className,
    ),
    style: { ...(vars as CSSProperties), ...style } as CSSProperties,
  };
}

function make<T extends ElementType>(Tag: T) {
  return function Motion(props: MotionProps<T>): ReactElement {
    const { rest, className, style } = resolveMotion(props as MotionOwnProps & { className?: string; style?: CSSProperties });
    const Component = Tag as ElementType;
    return <Component {...rest} className={className} style={style} />;
  };
}

export const motion = {
  div: make("div"),
  span: make("span"),
  p: make("p"),
  h1: make("h1"),
  h2: make("h2"),
  h3: make("h3"),
  a: make("a"),
  button: make("button"),
  li: make("li"),
  section: make("section"),
  article: make("article"),
};
