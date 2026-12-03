"use client";

import { Eyebrow, MaskedLines, Reveal } from "../ui";

const pillars = [
  {
    no: "I",
    title: "The season decides",
    body: "Each morning, growers and day-boat fishermen tell us what the menu will be. We cook what is at its best that day.",
  },
  {
    no: "II",
    title: "Fire & patience",
    body: "Embers, smoke and slow heat. Our sauces take three days and our duck ages for twenty-one.",
  },
  {
    no: "III",
    title: "Hospitality first",
    body: "The table is yours for the night. We serve at your pace, with care and without ceremony.",
  },
];

export default function Story() {
  return (
    <section id="story" className="relative section-pad py-32 md:py-44">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow index="01">Our story</Eyebrow>
          </Reveal>

          <h2 className="mt-10 font-display text-[clamp(38px,5.4vw,84px)] leading-[0.98] font-light tracking-[-0.015em] text-ivory">
            <MaskedLines
              lines={[
                "A room built for",
                <>
                  <em className="text-champagne italic">lingering</em> — and a
                </>,
                "kitchen built on care.",
              ]}
            />
          </h2>

          <div className="mt-12 grid max-w-2xl gap-8 text-[15px] leading-[1.8] text-ivory/70 md:grid-cols-2">
            <Reveal delay={0.1}>
              <p>
                <span className="float-left mt-1 mr-3 font-display text-6xl leading-[0.8] text-champagne">S</span>
                AVORA began with a simple idea: a restaurant should feel like a warm house on a cold night. We
                found an old bakery with tall arched windows and kept its plaster, its light and its quiet.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Today, Chef Elena Marchetti cooks with fire and restraint. The plates are precise but never stiff,
                the wine list is personal, and the room is lit as if for a single table.
              </p>
              <p className="mt-6 font-display text-2xl text-ivory italic">— Elena Marchetti, Chef-Founder</p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mt-24 grid gap-px overflow-hidden rounded-sm border border-ivory/[0.07] bg-ivory/[0.07] md:mt-32 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.no} delay={i * 0.12} className="glass-panel group p-8 md:p-10">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-4xl text-champagne/80 italic">{p.no}</span>
              <span className="h-px w-8 bg-champagne/40 transition-all duration-700 group-hover:w-16 group-hover:bg-champagne" />
            </div>
            <h3 className="mt-10 font-display text-3xl font-light text-ivory">{p.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-ivory/60">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
