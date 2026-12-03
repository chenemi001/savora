"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { chapters } from "@/lib/content";
import { scrollToId, useActiveChapter, useIntroDone } from "@/lib/experience-store";

/** Vertical chapter index on the right edge: where you are in the walk through the room. */
export default function ChapterRail() {
  const active = useActiveChapter();
  const introDone = useIntroDone();
  const [overFooter, setOverFooter] = useState(false);

  // Step aside once the footer scrolls into view.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setOverFooter(entry.isIntersecting), {
      rootMargin: "0px 0px -35% 0px",
    });
    io.observe(footer);
    return () => io.disconnect();
  }, []);
  const show = introDone && !overFooter;

  return (
    <motion.nav
      aria-label="Chapters"
      className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col items-end gap-5 lg:flex xl:right-8"
      initial={{ opacity: 0, x: 20 }}
      animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
      transition={{ duration: 1, delay: introDone && !overFooter ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: show ? "auto" : "none" }}
    >
      {chapters.map((chapter, i) => {
        const isActive = i === active;
        return (
          <button
            key={chapter.id}
            onClick={() => scrollToId(chapter.id)}
            className="group relative flex items-center gap-3"
            aria-current={isActive ? "step" : undefined}
            aria-label={`Go to ${chapter.label}`}
          >
            <span
              className={`pointer-events-none absolute right-full mr-3 rounded-full bg-ink/70 px-3 py-1.5 text-[10px] tracking-[0.3em] whitespace-nowrap uppercase backdrop-blur-md transition-all duration-500 translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${
                isActive ? "text-ivory" : "text-ivory/70"
              }`}
            >
              {chapter.label}
            </span>
            <span className={`text-[10px] tabular-nums transition-colors duration-500 ${isActive ? "text-champagne" : "text-ivory/40"}`}>0{i + 1}</span>
            <span
              className={`block h-px transition-all duration-700 ${
                isActive ? "w-10 bg-champagne" : "w-4 bg-ivory/30 group-hover:w-7 group-hover:bg-ivory/60"
              }`}
            />
          </button>
        );
      })}
    </motion.nav>
  );
}
