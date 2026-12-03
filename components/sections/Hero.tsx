"use client";

import { motion } from "framer-motion";
import { scrollToId, useIntroDone } from "@/lib/experience-store";
import { EASE, MaskedLines } from "../ui";

export default function Hero() {
  const ready = useIntroDone();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1.1, ease: EASE, delay },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col justify-end px-5 pt-32 pb-24 md:px-12 md:pb-20 lg:pb-24"
    >
      <div className="max-w-[min(760px,100%)]">
        <motion.div {...fade(0.6)} className="mb-7 flex items-center gap-4 text-[10px] tracking-[0.4em] text-champagne uppercase md:text-[11px]">
          <span className="h-px w-10 bg-champagne/60" />
          Fine dining · Old Town
        </motion.div>

        <h1 className="font-display text-[clamp(50px,8.4vw,136px)] leading-[0.9] font-light tracking-[-0.02em] text-ivory">
          <MaskedLines
            animateNow={ready}
            delay={0.35}
            lines={[
              "Where evenings",
              <>
                become <em className="font-normal text-champagne italic">ritual</em>
              </>,
            ]}
          />
        </h1>

        <motion.p {...fade(0.95)} className="mt-8 max-w-md text-[15px] leading-relaxed text-ivory/70 md:text-base">
          Step inside SAVORA, a candlelit dining room of plaster arches, walnut and glass. The menu follows the
          seasons, and nobody hurries you.
        </motion.p>

        <motion.div {...fade(1.1)} className="mt-10 flex flex-wrap items-center gap-4">
          <button onClick={() => scrollToId("reserve")} className="btn-gold btn-lg">
            Reserve a table
          </button>
          <button onClick={() => scrollToId("menu")} className="btn-ghost btn-lg">
            Explore the menu
          </button>
        </motion.div>
      </div>

      {/* Bottom row: opening hours and scroll cue */}
      <motion.div
        {...fade(1.4)}
        className="pointer-events-none absolute inset-x-5 bottom-7 flex items-end justify-between text-[10px] tracking-[0.32em] text-ivory/50 uppercase md:inset-x-12"
      >
        <span className="hidden sm:block">
          Tonight <span className="mx-2 text-champagne">·</span> from 17:30
        </span>
        <button
          onClick={() => scrollToId("story")}
          className="pointer-events-auto mx-auto flex flex-col items-center gap-3 text-ivory/60 transition-colors hover:text-ivory sm:mx-0"
        >
          <span>Scroll to enter</span>
          <span className="relative block h-10 w-px overflow-hidden bg-ivory/15">
            <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-champagne" />
          </span>
        </button>
        <span className="hidden sm:block">51.5072° N</span>
      </motion.div>
    </section>
  );
}
