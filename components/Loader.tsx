"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { experience, markIntroDone } from "@/lib/experience-store";

const LETTERS = "SAVORA".split("");
const EASE = [0.76, 0, 0.24, 1] as const;
const MIN_DURATION = 1800; // ms; long enough to read as intentional, never a stall
const MAX_WAIT = 25000; // ms; on a very slow network, reveal the page and keep loading behind it

export default function Loader() {
  const [display, setDisplay] = useState(0);
  const [visible, setVisible] = useState(true);
  const shown = useRef(0);

  useEffect(() => {
    const start = performance.now();
    let last = start;
    let frame = 0;
    let finished = false;

    const tick = (now: number) => {
      const elapsed = now - start;
      // Time-based easing, so the counter moves at the same pace on a 15 fps phone and a 144 Hz monitor.
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      // Until the 3D chunk starts reporting, crawl gently so the counter never sits at 0.
      const crawl = Math.min(28, elapsed / 90);
      const target = experience.sceneReady ? 100 : Math.max(experience.loadProgress, crawl);
      shown.current += (target - shown.current) * (1 - Math.exp(-dt * 5));
      if (target === 100 && shown.current > 99.4) shown.current = 100;
      setDisplay(shown.current);

      const done = experience.sceneReady && shown.current === 100 && elapsed > MIN_DURATION;
      if (!finished && (done || elapsed > MAX_WAIT)) {
        finished = true;
        setVisible(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const pct = Math.round(display);

  return (
    <AnimatePresence onExitComplete={markIntroDone}>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col bg-ink text-ivory"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.55 }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
          role="status"
          aria-live="polite"
          aria-label={`Loading SAVORA, ${pct} percent`}
        >
          {/* Soft candle glow that brightens as the room loads */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: 0.25 + (display / 100) * 0.75,
              background:
                "radial-gradient(ellipse 50% 40% at 50% 55%, rgba(205,182,138,0.16), transparent 70%)",
            }}
          />

          <div className="relative flex items-center justify-between px-6 pt-6 text-[10px] tracking-[0.35em] text-ivory/50 uppercase md:px-12 md:pt-10">
            <span>Fine dining</span>
            <span>Est. 2019</span>
          </div>

          <div className="relative flex flex-1 flex-col items-center justify-center">
            <h2 className="flex overflow-hidden font-display text-[clamp(56px,14vw,190px)] leading-none font-light tracking-[0.08em]">
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-110%" }}
                  transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.07 }}
                >
                  {letter}
                </motion.span>
              ))}
            </h2>

            <motion.p
              className="mt-6 font-display text-lg text-champagne italic md:text-xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
            >
              Your table is being prepared
            </motion.p>

            <div className="mt-10 h-px w-[min(260px,60vw)] overflow-hidden bg-ivory/10">
              <div
                className="h-full origin-left bg-gradient-to-r from-gold via-champagne to-ivory"
                style={{ transform: `scaleX(${display / 100})` }}
              />
            </div>
          </div>

          <div className="relative flex items-end justify-between px-6 pb-6 md:px-12 md:pb-10">
            <span className="text-[10px] tracking-[0.35em] text-ivory/50 uppercase">
              Loading the dining room
            </span>
            <span className="font-display text-5xl leading-none font-light tabular-nums md:text-7xl">
              {String(pct).padStart(3, "0")}
              <span className="ml-1 align-top text-base text-champagne">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
