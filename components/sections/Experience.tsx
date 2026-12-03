"use client";

import { experiences, stats } from "@/lib/content";
import { Eyebrow, MaskedLines, Reveal } from "../ui";

export default function Experience() {
  return (
    <section id="experience" className="relative flex min-h-[120svh] flex-col justify-between section-pad py-32 md:py-44">
      <div className="ml-auto max-w-2xl text-right">
        <Reveal className="flex justify-end">
          <Eyebrow index="03">The experience</Eyebrow>
        </Reveal>
        <h2 className="mt-10 font-display text-[clamp(40px,5.6vw,92px)] leading-[0.95] font-light text-ivory">
          <MaskedLines
            lines={[
              "An evening in",
              <>
                <em className="text-champagne italic">three</em> movements
              </>,
            ]}
          />
        </h2>
        <Reveal delay={0.15}>
          <p className="mt-8 ml-auto max-w-md text-[15px] leading-[1.8] text-ivory/65">
            Glass pendants glow above the island and the garden grows into the room. The light follows the
            evening, from golden dusk to candlelight.
          </p>
        </Reveal>
      </div>

      <div className="mt-24">
        <div className="grid gap-4 md:grid-cols-3">
          {experiences.map((item, i) => (
            <Reveal key={item.no} delay={i * 0.12}>
              <article className="experience-card glass-panel group relative h-full overflow-hidden rounded-sm p-8 md:p-10">
                <div className="flex items-center justify-between text-[10px] tracking-[0.32em] text-champagne uppercase">
                  <span>Movement {item.no}</span>
                  <span className="h-1.5 w-1.5 rotate-45 border border-champagne/70 transition-transform duration-700 group-hover:rotate-[225deg]" />
                </div>
                <h3 className="mt-16 font-display text-[34px] leading-none font-light text-ivory md:mt-24">{item.title}</h3>
                <p className="mt-5 text-sm leading-relaxed text-ivory/60">{item.body}</p>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-champagne to-transparent transition-all duration-1000 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-ivory/10 pt-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <dt className="order-2 text-[10px] tracking-[0.32em] text-ivory/50 uppercase">{s.label}</dt>
                <dd className="order-1 font-display text-5xl font-light text-ivory md:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
