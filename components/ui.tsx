"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Editorial headline: each line slides up from behind a mask. */
export function MaskedLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  animateNow,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** When given, animate on this flag instead of on scroll into view. */
  animateNow?: boolean;
}) {
  const trigger =
    animateNow === undefined
      ? { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -10% 0px" } }
      : { animate: { y: animateNow ? "0%" : "105%" } };

  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            initial={{ y: "105%" }}
            transition={{ duration: 1.25, ease: EASE, delay: delay + i * 0.12 }}
            {...trigger}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Small uppercase chapter label with a champagne rule. */
export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 text-[10px] tracking-[0.38em] text-champagne uppercase md:text-[11px]">
      {index && <span className="text-ivory/50">{index}</span>}
      <span className="h-px w-10 bg-champagne/60" />
      <span>{children}</span>
    </div>
  );
}
