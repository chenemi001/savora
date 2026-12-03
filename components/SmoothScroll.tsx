"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { chapters } from "@/lib/content";
import { experience, setActiveChapter, useIntroDone } from "@/lib/experience-store";

/**
 * Smooth scrolling (Lenis) and the scroll → camera mapping.
 *
 * Each chapter section has an anchor: the scroll position at which the section's centre
 * meets the viewport's centre. Camera keyframe i is reached exactly at anchor i, and the
 * camera travels between keyframes as you scroll between sections, so the 3D view always
 * matches the copy on screen, whatever the section heights are.
 */
export default function SmoothScroll() {
  const introDone = useIntroDone();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Always begin the journey at the entrance, even after a reload mid-page.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    let anchors: number[] = [];

    const measure = () => {
      const vh = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      anchors = chapters.map(({ id }, i) => {
        const el = document.getElementById(id);
        if (!el || i === 0) return 0;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const anchor = rect.height > vh ? top : top + rect.height / 2 - vh / 2;
        return Math.min(max, Math.max(0, anchor));
      });
      // Keep anchors strictly increasing so the mapping is always defined.
      for (let i = 1; i < anchors.length; i++) {
        if (anchors[i] <= anchors[i - 1]) anchors[i] = anchors[i - 1] + 1;
      }
    };

    const update = (scrollY: number) => {
      if (!anchors.length) measure();
      const last = anchors.length - 1;
      let t = last;
      for (let i = 0; i < last; i++) {
        if (scrollY < anchors[i + 1]) {
          t = i + Math.max(0, (scrollY - anchors[i]) / (anchors[i + 1] - anchors[i]));
          break;
        }
      }
      experience.cameraT = t;
      setActiveChapter(Math.min(last, Math.round(t)));
    };

    let lenis: Lenis | null = null;
    const onNativeScroll = () => update(window.scrollY);

    if (reduceMotion) {
      window.addEventListener("scroll", onNativeScroll, { passive: true });
    } else {
      lenis = new Lenis({ autoRaf: true, lerp: 0.085, wheelMultiplier: 0.9, anchors: false });
      lenis.on("scroll", (l: Lenis) => update(l.scroll));
      experience.lenis = lenis;
    }

    const onResize = () => {
      measure();
      update(window.scrollY);
    };
    window.addEventListener("resize", onResize);
    // Fonts and lazy content change section heights after first paint.
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    measure();
    update(window.scrollY);

    return () => {
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      lenis?.destroy();
      experience.lenis = null;
    };
  }, []);

  // Hold the page still while the loading screen is up.
  useEffect(() => {
    const root = document.documentElement;
    if (introDone) {
      root.classList.remove("is-loading");
      experience.lenis?.start();
    } else {
      root.classList.add("is-loading");
      experience.lenis?.stop();
    }
  }, [introDone]);

  return null;
}
