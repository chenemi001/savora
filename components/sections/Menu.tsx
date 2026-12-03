"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { menu } from "@/lib/content";
import { scrollToId } from "@/lib/experience-store";
import { EASE, Eyebrow, MaskedLines, Reveal } from "../ui";

const tagLabel: Record<string, string> = {
  V: "Vegetarian",
  VG: "Vegan",
  GF: "Gluten free",
  Signature: "Signature",
};

export default function Menu() {
  const [activeId, setActiveId] = useState(menu[0].id);
  const category = menu.find((c) => c.id === activeId) ?? menu[0];

  return (
    <section id="menu" className="relative section-pad py-32 md:py-44">
      <div className="grid items-start gap-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-36 lg:col-span-4">
          <Reveal>
            <Eyebrow index="02">The menu</Eyebrow>
          </Reveal>
          <h2 className="mt-10 font-display text-[clamp(40px,5vw,80px)] leading-[0.95] font-light text-ivory">
            <MaskedLines
              lines={[
                "Composed",
                <>
                  by the <em className="text-champagne italic">season</em>
                </>,
              ]}
            />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-sm text-[15px] leading-[1.8] text-ivory/65">
              The menu changes as the market does. Choose à la carte, or let the kitchen guide you through nine
              courses.
            </p>
            <div className="mt-10 flex max-w-sm items-end justify-between border-t border-ivory/10 pt-6">
              <div>
                <div className="text-[10px] tracking-[0.32em] text-champagne uppercase">Tasting menu</div>
                <div className="mt-2 font-display text-2xl text-ivory">Nine courses</div>
              </div>
              <div className="text-right">
                <div className="font-display text-3xl text-ivory">£125</div>
                <div className="text-xs text-ivory/50">Wine pairing £85</div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="glass-panel-strong rounded-sm p-6 sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-14">
          {/* Category tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar -mx-2 flex gap-1 overflow-x-auto border-b border-ivory/10 px-2"
          >
            {menu.map((c) => {
              const selected = c.id === activeId;
              return (
                <button
                  key={c.id}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${c.id}`}
                  onClick={() => setActiveId(c.id)}
                  className={`relative shrink-0 px-3 pt-2 pb-5 text-[11px] tracking-[0.26em] uppercase transition-colors duration-300 sm:px-5 ${
                    selected ? "text-ivory" : "text-ivory/45 hover:text-ivory/80"
                  }`}
                >
                  {c.label}
                  {selected && (
                    <motion.span
                      layoutId="menu-tab"
                      className="absolute inset-x-3 -bottom-px h-px bg-champagne sm:inset-x-5"
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              role="tabpanel"
              id={`panel-${category.id}`}
              aria-labelledby={`tab-${category.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p className="mt-10 font-display text-xl text-champagne italic">{category.note}</p>

              <ul className="mt-6">
                {category.items.map((dish, i) => (
                  <motion.li
                    key={dish.name}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.05 + i * 0.07 }}
                    className="dish group relative border-b border-ivory/[0.08] py-7 last:border-b-0"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="w-6 shrink-0 text-[10px] text-champagne/60 tabular-nums">0{i + 1}</span>
                      <h3 className="font-display text-[26px] leading-tight font-light text-ivory transition-transform duration-500 group-hover:translate-x-1.5 sm:text-3xl">
                        {dish.name}
                      </h3>
                      <span className="dish-leader mb-1.5 hidden flex-1 sm:block" aria-hidden="true" />
                      <span className="ml-auto font-display text-2xl text-ivory tabular-nums sm:ml-0">
                        <span className="mr-0.5 text-base text-champagne">£</span>
                        {dish.price}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 pl-10">
                      <p className="text-sm text-ivory/55">{dish.description}</p>
                      {dish.tags?.map((tag) => (
                        <span
                          key={tag}
                          title={tagLabel[tag]}
                          className={`rounded-full border px-2.5 py-0.5 text-[9px] tracking-[0.2em] uppercase ${
                            tag === "Signature"
                              ? "border-champagne/50 text-champagne"
                              : "border-ivory/15 text-ivory/50"
                          }`}
                        >
                          {tag === "Signature" ? "Signature" : tag}
                        </span>
                      ))}
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
            <span>V vegetarian · VG vegan · GF gluten free. Please tell us about any allergies.</span>
            <button onClick={() => scrollToId("reserve")} className="link-underline shrink-0 text-[11px] tracking-[0.26em] text-ivory uppercase">
              Book this menu
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
