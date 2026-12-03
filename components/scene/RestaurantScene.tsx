"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";
import { buildCameraPath, introOffset } from "./camera-path";
import { experience, markSceneReady, setLoadProgress } from "@/lib/experience-store";

// Optimised copies of public/models/savora-restaurant.glb (meshopt + WebP).
// Desktop: ~880k triangles, 2048px textures, 5.9 MB. Mobile: ~340k triangles, 1024px, 2.7 MB.
export const MODEL_DESKTOP = "/models/savora-restaurant.desktop.glb";
export const MODEL_MOBILE = "/models/savora-restaurant.mobile.glb";

export function pickModelUrl() {
  if (typeof window === "undefined") return MODEL_DESKTOP;
  const small = window.matchMedia("(max-width: 820px)").matches;
  const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
  return small || lowPower ? MODEL_MOBILE : MODEL_DESKTOP;
}

const BACKGROUND = "#130d09";

/* ------------------------------------------------------------------ */
/* Model                                                               */
/* ------------------------------------------------------------------ */

function Restaurant({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  useMemo(() => {
    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const material = mesh.material as THREE.MeshStandardMaterial;
      // The camera travels inside the room, so both faces of the single shell must render.
      material.side = THREE.DoubleSide;
      material.envMapIntensity = 0.55;
      material.needsUpdate = true;
    });
  }, [scene]);

  useEffect(() => {
    // Wait two frames so the first real render (and shader compile) has happened.
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => markSceneReady());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return <primitive object={scene} />;
}

/** Forwards three.js loading progress to the DOM loading screen. */
function ProgressReporter() {
  const progress = useProgress((s) => s.progress);
  useEffect(() => {
    // Leave the last few percent for the first rendered frame.
    setLoadProgress(Math.min(96, progress));
  }, [progress]);
  return null;
}

/* ------------------------------------------------------------------ */
/* Lighting: warm evening service, gently flickering pendants          */
/* ------------------------------------------------------------------ */

const pendants: { position: [number, number, number]; intensity: number }[] = [
  { position: [0.1, 0.25, -0.22], intensity: 0.09 }, // glass pendants over the island
  { position: [0.0, 0.27, -0.38], intensity: 0.07 }, // marble bar
  { position: [-0.17, 0.26, -0.2], intensity: 0.06 }, // rear dining tables
  { position: [-0.15, 0.27, 0.22], intensity: 0.06 }, // front dining tables
  { position: [0.15, 0.27, 0.3], intensity: 0.05 }, // entrance tables
];

function Lights() {
  const refs = useRef<(THREE.PointLight | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((light, i) => {
      if (!light) return;
      const flicker = 0.94 + 0.06 * Math.sin(t * 2.1 + i * 1.7) * Math.sin(t * 0.9 + i);
      light.intensity = pendants[i].intensity * flicker;
    });
  });

  return (
    <>
      <hemisphereLight args={["#ffe2bb", "#24160d", 0.72]} />
      <ambientLight intensity={0.25} color="#ffeedd" />
      <directionalLight position={[0.8, 1.4, 1.6]} intensity={1.35} color="#ffd29a" />
      <directionalLight position={[-1.2, 0.8, -0.6]} intensity={0.35} color="#9fb4ff" />
      {pendants.map((p, i) => (
        <pointLight
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={p.position}
          intensity={p.intensity}
          color="#ffc98a"
          distance={0.9}
          decay={2}
        />
      ))}
      {/* A small, locally rendered environment for soft warm reflections (no HDR download). */}
      <Environment resolution={64} frames={1}>
        <color attach="background" args={["#2a1d14"]} />
        <Lightformer form="rect" intensity={1.4} color="#ffd8a6" position={[0, 3, 2]} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={0.8} color="#ffbf7a" position={[-3, 1, -1]} scale={2} />
        <Lightformer form="rect" intensity={0.4} color="#cfd8ff" position={[3, 1, -2]} scale={[2, 4, 1]} />
      </Environment>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Camera rig: scroll-driven path + intro dolly + breathing + parallax */
/* ------------------------------------------------------------------ */

const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

function CameraRig() {
  const get = useThree((s) => s.get);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const isPortrait = width < height * 0.9;
  const path = useMemo(() => buildCameraPath(isPortrait), [isPortrait]);

  // Mutable per-frame state lives in a ref, so the render function stays pure.
  const rig = useRef({
    t: experience.cameraT,
    introTime: 0,
    px: 0,
    py: 0,
    position: new THREE.Vector3(),
    target: new THREE.Vector3(),
    reduceMotion: false,
  });

  useEffect(() => {
    rig.current.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    const camera = get().camera as THREE.PerspectiveCamera;
    camera.fov = isPortrait ? 64 : 46;
    camera.near = 0.004;
    camera.far = 30;
    camera.updateProjectionMatrix();
  }, [get, isPortrait]);

  useFrame(({ clock, camera }, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 20);
    const r = rig.current;
    const { position, target, reduceMotion } = r;

    // Scroll already arrives smoothed by Lenis; a second, slower damp gives the camera weight.
    r.t = THREE.MathUtils.damp(r.t, experience.cameraT, reduceMotion ? 20 : 2.8, dt);
    r.px = THREE.MathUtils.damp(r.px, experience.pointerX, 2.2, dt);
    r.py = THREE.MathUtils.damp(r.py, experience.pointerY, 2.2, dt);

    if (experience.introDone) r.introTime += dt;
    const intro = reduceMotion ? 1 : easeInOutCubic(Math.min(1, r.introTime / 3.6));

    const u = THREE.MathUtils.clamp(r.t / (path.count - 1), 0, 1);
    path.positions.getPoint(u, position);
    path.targets.getPoint(u, target);

    // Intro: glide in from further out in the night towards the open front of the restaurant.
    position.addScaledVector(introOffset, 1 - intro);

    if (!reduceMotion) {
      const time = clock.elapsedTime;
      // Handheld "breathing", kept tiny so it never pushes the lens into furniture.
      position.x += Math.sin(time * 0.27) * 0.003;
      position.y += Math.sin(time * 0.35) * 0.002;
      // Pointer parallax mostly moves where we look, not where we stand.
      target.x += r.px * 0.035;
      target.y -= r.py * 0.02;
      position.x += r.px * 0.004;
    }

    camera.position.copy(position);
    camera.lookAt(target);
  });

  return null;
}

/* ------------------------------------------------------------------ */
/* Canvas                                                              */
/* ------------------------------------------------------------------ */

export default function RestaurantScene({ modelUrl }: { modelUrl: string }) {
  // This component only ever renders in the browser (loaded with ssr: false).
  const maxDpr = modelUrl === MODEL_MOBILE ? 1.5 : 1.75;
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio || 1, maxDpr));

  return (
    <Canvas
      dpr={dpr}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      camera={{ fov: 46, near: 0.004, far: 30, position: [0.85, 0.55, 1.9] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.0;
      }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr(1)}
        onIncline={() => setDpr(Math.min(window.devicePixelRatio || 1, maxDpr))}
        flipflops={3}
      />
      <color attach="background" args={[BACKGROUND]} />
      <fog attach="fog" args={[BACKGROUND, 1.9, 5]} />

      <Lights />

      {/* Dark stone ground so the room sits in the night, not in a void. */}
      <mesh rotation-x={-Math.PI / 2} position-y={-0.002}>
        <circleGeometry args={[8, 64]} />
        <meshStandardMaterial color="#1d140e" roughness={0.92} metalness={0} />
      </mesh>

      <ProgressReporter />
      <Suspense fallback={null}>
        <Restaurant url={modelUrl} />
      </Suspense>

      <CameraRig />
    </Canvas>
  );
}
