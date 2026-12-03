import * as THREE from "three";

/**
 * Camera keyframes through the SAVORA restaurant model.
 *
 * The model is a single mesh, about 0.63 (x) × 0.44 (y) × 1.0 (z) units, floor at y = 0.
 * The front (+z) is open. A clear central aisle runs along x ≈ 0 from the entrance to the
 * marble bar at the back (z ≈ -0.42). Tables line the left wall, and planters and the
 * island counter with the pendant lamps sit on the right (x 0.05 – 0.22, z -0.35 – -0.05).
 * Every keyframe, and the stretch between neighbouring keyframes, was checked by rendering
 * the real model, so the camera never passes through walls, furniture or the hanging lamps.
 *
 * One keyframe per chapter, in the same order as `chapters` in lib/content.ts.
 */
type Keyframe = { position: [number, number, number]; target: [number, number, number] };

const desktop: Keyframe[] = [
  // 0 · Arrival: the establishing shot from outside the open front, framed to the right.
  { position: [0.3, 0.27, 1.02], target: [-0.16, 0.15, 0.02] },
  // 1 · Our Story: stepping into the threshold, looking down the dining room.
  { position: [0.05, 0.2, 0.6], target: [-0.02, 0.14, -0.2] },
  // 2 · Menu: through the arch, the aisle leading to the marble bar.
  { position: [0.01, 0.18, 0.12], target: [0.0, 0.13, -0.5] },
  // 3 · Experience: a wide view across the island, its glass pendants, the plants and arched windows.
  { position: [-0.1, 0.18, 0.0], target: [0.18, 0.15, -0.32] },
  // 4 · Reserve: at the back of the room, looking out over the tables.
  { position: [-0.02, 0.2, -0.28], target: [-0.05, 0.12, 0.4] },
];

/** Portrait screens see less width, so the opening shot pulls back to fit the room in. */
const portrait: Keyframe[] = [
  { position: [0.12, 0.3, 1.45], target: [0.0, 0.16, 0.0] },
  { position: [0.04, 0.2, 0.66], target: [-0.02, 0.14, -0.2] },
  desktop[2],
  { position: [-0.08, 0.18, 0.0], target: [0.16, 0.15, -0.3] },
  desktop[4],
];

/** Where the camera starts before the intro dolly brings it to keyframe 0. */
export const introOffset = new THREE.Vector3(0.55, 0.28, 0.9);

export type CameraPath = {
  positions: THREE.CatmullRomCurve3;
  targets: THREE.CatmullRomCurve3;
  count: number;
};

export function buildCameraPath(isPortrait: boolean): CameraPath {
  const frames = isPortrait ? portrait : desktop;
  const toVec = (v: [number, number, number]) => new THREE.Vector3(...v);

  return {
    // Centripetal Catmull-Rom avoids overshoot, so the camera stays inside the checked corridor.
    positions: new THREE.CatmullRomCurve3(
      frames.map((f) => toVec(f.position)),
      false,
      "centripetal",
    ),
    targets: new THREE.CatmullRomCurve3(
      frames.map((f) => toVec(f.target)),
      false,
      "centripetal",
    ),
    count: frames.length,
  };
}
