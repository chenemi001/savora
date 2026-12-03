"use client";

import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/content";
import { scrollToId } from "@/lib/experience-store";
import { Reveal } from "../ui";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-ink/85 section-pad pt-24 pb-10 backdrop-blur-xl md:pt-32">
      <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal>
          <h4 className="footer-heading">Visit</h4>
          <address className="mt-5 text-[15px] leading-relaxed text-ivory/75 not-italic">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(site.address.join(", "))}`}
            target="_blank"
            rel="noreferrer"
            className="link-underline mt-5 inline-flex items-center gap-1.5 text-[11px] tracking-[0.24em] text-ivory uppercase"
          >
            Directions <ArrowUpRight size={12} />
          </a>
        </Reveal>

        <Reveal delay={0.08}>
          <h4 className="footer-heading">Hours</h4>
          <ul className="mt-5 space-y-2 text-[15px] text-ivory/75">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-6 sm:max-w-[240px]">
                <span>{h.days}</span>
                <span className="text-ivory/50 tabular-nums">{h.time}</span>
              </li>
            ))}
            <li className="text-ivory/40">Monday — closed</li>
          </ul>
        </Reveal>

        <Reveal delay={0.16}>
          <h4 className="footer-heading">Contact</h4>
          <ul className="mt-5 space-y-2 text-[15px] text-ivory/75">
            <li>
              <a className="link-underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                {site.phone}
              </a>
            </li>
            <li>
              <a className="link-underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.24}>
          <h4 className="footer-heading">Follow</h4>
          <ul className="mt-5 space-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-[15px] text-ivory/75 transition-colors hover:text-champagne"
                >
                  {s.label}
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Monumental wordmark */}
      <Reveal y={60} className="mt-24 select-none md:mt-32">
        <div
          aria-hidden="true"
          className="footer-wordmark text-center font-display leading-[0.8] font-light tracking-[0.12em] text-[clamp(72px,19vw,330px)]"
        >
          SAVORA
        </div>
      </Reveal>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-[11px] tracking-[0.2em] text-ivory/40 uppercase sm:flex-row">
        <span>© {site.name} · All rights reserved</span>
        <button onClick={() => scrollToId("home")} className="link-underline text-ivory/70 hover:text-ivory">
          Back to the entrance ↑
        </button>
      </div>
    </footer>
  );
}
