"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { chapters, navLinks, site } from "@/lib/content";
import { experience, scrollToId, useActiveChapter, useIntroDone } from "@/lib/experience-store";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Nav() {
  const introDone = useIntroDone();
  const active = useActiveChapter();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Tuck the bar away while reading downwards, bring it back on any upward scroll.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 240);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Freeze the page behind the mobile menu.
  useEffect(() => {
    if (open) experience.lenis?.stop();
    else if (introDone) experience.lenis?.start();
    document.documentElement.classList.toggle("menu-open", open);
  }, [open, introDone]);

  const go = (id: string) => {
    setOpen(false);
    // Let the menu start closing before the long glide begins.
    window.setTimeout(() => scrollToId(id), open ? 350 : 0);
  };

  const activeId = chapters[active]?.id;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={introDone ? { y: hidden && !open ? -100 : 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: introDone && !scrolled ? 0.9 : 0 }}
      >
        <div
          className={`mx-auto flex items-center justify-between px-5 transition-[background-color,backdrop-filter,padding,border-color] duration-500 md:px-12 ${
            scrolled
              ? "border-b border-ivory/[0.06] bg-ink/55 py-4 backdrop-blur-xl"
              : "border-b border-transparent py-6 md:py-8"
          }`}
        >
          <button
            onClick={() => go("home")}
            className="group flex items-center gap-3 text-ivory"
            aria-label="SAVORA — back to top"
          >
            <span className="relative block h-2 w-2 rotate-45 border border-champagne transition-transform duration-700 group-hover:rotate-[225deg]" />
            <span className="font-display text-xl tracking-[0.42em] md:text-2xl">{site.name}</span>
          </button>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                className={`link-underline text-[11px] tracking-[0.28em] uppercase transition-colors duration-300 ${
                  activeId === link.id ? "text-ivory is-active" : "text-ivory/60 hover:text-ivory"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => go("reserve")} className="btn-gold hidden sm:inline-flex">
              Reserve a table
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-champagne/60 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={18} strokeWidth={1.4} /> : <Menu size={18} strokeWidth={1.4} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink/95 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {[{ id: "home", label: "Arrival" }, ...navLinks].map((link, i) => (
                <motion.button
                  key={link.id}
                  onClick={() => go(link.id)}
                  className="flex items-baseline gap-4 text-left"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.06 }}
                >
                  <span className="font-sans text-[10px] tracking-[0.3em] text-champagne">0{i + 1}</span>
                  <span className="font-display text-5xl font-light text-ivory">{link.label}</span>
                </motion.button>
              ))}
            </nav>
            <motion.div
              className="flex flex-col gap-1 text-sm text-ivory/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span>{site.address.join(", ")}</span>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
