"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useState } from "react";
import { experience, markSceneReady, useActiveChapter } from "@/lib/experience-store";

const RestaurantScene = dynamic(() => import("./RestaurantScene"), { ssr: false });

/** If WebGL or the model fails, show a still, warm backdrop instead of a blank page. */
class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("SAVORA scene failed to load:", error);
    markSceneReady();
  }

  render() {
    return this.state.failed ? <StaticBackdrop /> : this.props.children;
  }
}

function StaticBackdrop() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,#4a3322_0%,#1c130d_55%,#0d0907_100%)]" />
  );
}

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const NO_WEBGL = "no-webgl";

export default function SceneLayer() {
  // null while deciding; then a model URL, or NO_WEBGL for the still fallback.
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const chapter = useActiveChapter();

  useEffect(() => {
    let cancelled = false;
    // Start fetching the 3D chunk straight away, then pick the right model for this device.
    import("./RestaurantScene").then((m) => {
      if (cancelled) return;
      if (hasWebGL()) {
        setModelUrl(m.pickModelUrl());
      } else {
        setModelUrl(NO_WEBGL);
        markSceneReady();
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Pointer position drives a subtle parallax in the camera rig.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      experience.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      experience.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-ink">
      {modelUrl === NO_WEBGL ? (
        <StaticBackdrop />
      ) : (
        <SceneErrorBoundary>{modelUrl && <RestaurantScene modelUrl={modelUrl} />}</SceneErrorBoundary>
      )}

      {/* Chapter-aware scrim: lighter on arrival, deeper where there is text to read. */}
      <div className="scene-scrim" data-chapter={chapter} />
      <div className="scene-vignette" />
      <div className="scene-grain" />
    </div>
  );
}
