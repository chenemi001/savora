"use client";

import { useSyncExternalStore } from "react";
import type Lenis from "lenis";

/**
 * A tiny, framework-free store shared between the DOM (scroll, pointer, loader)
 * and the WebGL scene. Hot values (camera progress, pointer) are read every frame
 * straight from `experience`; React only subscribes to the rare, discrete ones.
 */
export const experience = {
  /** Camera progress in keyframe space: 0 = first chapter, N-1 = last chapter. */
  cameraT: 0,
  /** Pointer position, normalised to -1..1. */
  pointerX: 0,
  pointerY: 0,
  activeChapter: 0,
  /** Real asset loading progress, 0..100, reported from inside the WebGL scene. */
  loadProgress: 0,
  sceneReady: false,
  introDone: false,
  lenis: null as Lenis | null,
};

type Listener = () => void;
const listeners = new Set<Listener>();

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function notify() {
  listeners.forEach((listener) => listener());
}

export function setActiveChapter(index: number) {
  if (experience.activeChapter === index) return;
  experience.activeChapter = index;
  notify();
}

export function setLoadProgress(progress: number) {
  const value = Math.max(experience.loadProgress, Math.min(100, progress));
  if (value === experience.loadProgress) return;
  experience.loadProgress = value;
  notify();
}

export function useLoadProgress() {
  return useSyncExternalStore(
    subscribe,
    () => experience.loadProgress,
    () => 0,
  );
}

export function markSceneReady() {
  if (experience.sceneReady) return;
  experience.sceneReady = true;
  experience.loadProgress = 100;
  notify();
}

export function markIntroDone() {
  if (experience.introDone) return;
  experience.introDone = true;
  notify();
}

export function useActiveChapter() {
  return useSyncExternalStore(
    subscribe,
    () => experience.activeChapter,
    () => 0,
  );
}

export function useSceneReady() {
  return useSyncExternalStore(
    subscribe,
    () => experience.sceneReady,
    () => false,
  );
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => experience.introDone,
    () => false,
  );
}

/** Smooth-scrolls to a section id, using Lenis when it is running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (experience.lenis) {
    experience.lenis.scrollTo(el, { duration: 2.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
