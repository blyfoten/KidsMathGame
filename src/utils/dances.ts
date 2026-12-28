import type { Dance } from './catalogue';

/**
 * Where the body parts are at one moment, in the coordinates of the hero drawing.
 * Hands are [x, y, elbow bend, behind the body], feet are [x, y, knee bend].
 */
export interface Pose {
  hip: number[];
  chest: number[];
  /** x, y and tilt. */
  head: number[];
  lh: number[];
  rh: number[];
  lf: number[];
  rf: number[];
  /** x, y and rotation of the whole hero. */
  move: number[];
  /** Length of half an arm, and 1 for arms that ripple instead of reaching for a point. */
  arms: number[];
}

const { PI, sin, cos, abs, max, min } = Math;

const pose = (parts: Partial<Pose>): Pose => ({
  hip: [0, 0],
  chest: [0, 0],
  head: [0, 0, 0],
  lh: [30, 118, 1, 0],
  rh: [90, 118, -1, 0],
  lf: [48, 158, 1],
  rf: [72, 158, -1],
  move: [0, 0, 0],
  arms: [23, 0],
  ...parts,
});

const ease = (x: number) => {
  const t = min(1, max(0, x));
  return t * t * t * (t * (6 * t - 15) + 10);
};

const blend = (from: Pose, to: Pose, t: number) =>
  Object.fromEntries(
    Object.entries(from).map(([part, values]) => [
      part,
      (values as number[]).map((v, i) => v + (to[part as keyof Pose][i] - v) * t),
    ])
  ) as unknown as Pose;

const floss = (beat: number) => {
  const f = PI * beat;
  const swing = Math.tanh(1.5 * sin(f)) / Math.tanh(1.5);
  const behind = Math.floor(beat / 2) % 2;
  const y = 128 - 7 * swing * swing;
  return pose({
    hip: [-10 * swing, 2 + 2 * cos(2 * f)],
    chest: [3 * swing, 1.5 * cos(2 * f)],
    head: [2 * sin(f - 0.5), 1.5 * cos(2 * f - 0.6), 5 * sin(f - 0.6)],
    lh: [47 + 41 * swing, y, 0, swing > 0 ? behind : 0],
    rh: [73 + 41 * swing, y, 0, swing < 0 ? behind : 0],
  });
};

const fastFeet = (beat: number) => {
  const f = PI * beat;
  const s = sin(f);
  const left = max(0, s) ** 1.3;
  const right = max(0, -s) ** 1.3;
  const up = -6 * abs(s);
  return pose({
    move: [9 * sin(f / 4), 0, 0],
    hip: [7 * s, 2 + up],
    chest: [3 * sin(f - 0.4), up * 0.8],
    head: [3 * sin(f - 0.8), up * 0.3 + 1.5 * cos(2 * f - 0.8), -5 * sin(f - 0.7)],
    lf: [47 - 24 * left + 9 * right, 158 - 20 * left, 1],
    rf: [73 + 24 * right - 9 * left, 158 - 20 * right, -1],
    lh: [34 + 14 * sin(f + 0.3), 104 + 18 * sin(f + 0.3), 1, 0],
    rh: [86 + 14 * sin(f + 0.3), 104 - 18 * sin(f + 0.3), -1, 0],
  });
};

const noodleArms = (beat: number) => {
  const f = PI * beat;
  return pose({
    hip: [6 * sin(f), 4 + 3 * cos(2 * f)],
    chest: [-3 * sin(f - 0.5), 2 * cos(2 * f - 0.4)],
    head: [9 * sin(f - 1), 2 * cos(2 * f - 0.8), 9 * sin(f - 1)],
    lf: [45, 158, 1.4 * cos(f)],
    rf: [75, 158, -1.4 * cos(f)],
    arms: [23, 1],
  });
};

const bodyWave = (beat: number) => {
  const f = (PI * beat) / 2;
  return pose({
    hip: [11 * sin(f), 3 + 3 * cos(2 * f)],
    chest: [8 * sin(f - 0.8), 2 * cos(2 * f - 0.8)],
    head: [4 * sin(f - 1.5), 2 * cos(2 * f - 1.4), 9 * sin(f - 1.4)],
    lf: [44, 158 - 3 * max(0, sin(f)), 1],
    rf: [76, 158 - 3 * max(0, -sin(f)), -1],
    lh: [28 - 17 * cos(f + 0.9), 84 + 30 * sin(f + 0.9), 1, 0],
    rh: [92 + 17 * cos(f - 0.6), 84 + 30 * sin(f - 0.6), -1, 0],
  });
};

const moonwalk = (beat: number) => {
  const f = PI * beat;
  const way = sin(f / 8);
  return pose({
    move: [22 * cos(f / 8), 0, 7 * way],
    hip: [4 * way, 2 + cos(2 * f)],
    chest: [2 * sin(f - 0.4), cos(2 * f - 0.4)],
    head: [3 * way, 1.5 * cos(2 * f - 0.8), 6 * way],
    lf: [52 + 13 * cos(f), 158 - 7 * max(0, sin(f)), 1],
    rf: [68 - 13 * cos(f), 158 - 7 * max(0, -sin(f)), -1],
    lh: [32 - 9 * cos(f - 0.3), 116 - 5 * cos(f - 0.3), 1, 0],
    rh: [88 - 9 * cos(f - 0.3), 116 + 5 * cos(f - 0.3), -1, 0],
  });
};

const backflip = (beat: number, top: number) => {
  const t = beat % 4;
  const flight = min(1, max(0, (t - 1.2) / 1.6));
  const up = 4 * flight * (1 - flight);
  // Bends the knees before the jump and after landing.
  const bend = flight === 0 ? sin((PI * t) / 1.2) ** 2 : flight === 1 ? sin((PI * (t - 2.8)) / 1.2) ** 2 : 0;
  return pose({
    move: [0, -max(40, 68 - top) * up, -360 * ease(flight)],
    hip: [0, 10 * bend],
    chest: [0, 9 * bend],
    head: [0, 3 * bend, 0],
    lf: [48, 158 - 12 * up, 1],
    rf: [72, 158 - 12 * up, -1],
    lh: [24 - 6 * up, 112 + 12 * bend - 46 * up, 1, 0],
    rh: [96 + 6 * up, 112 + 12 * bend - 46 * up, -1, 0],
  });
};

const headSpin = (beat: number, top: number) => {
  const b = beat % 16;
  const f = PI * b;
  const s = sin(f);
  const left = max(0, s);
  const right = max(0, -s);
  const steps = pose({
    hip: [6 * s, 2 - 4 * abs(s)],
    chest: [-3 * sin(f - 0.4), -3 * abs(s)],
    head: [3 * sin(f - 0.8), 0, -6 * sin(f - 0.6)],
    lf: [48 + 20 * left, 158 - 9 * left, 1],
    rf: [72 - 20 * right, 158 - 9 * right, -1],
    lh: [44 - 26 * left, 108 - 6 * s, 1, 0],
    rh: [76 + 26 * left, 108 - 6 * s, -1, 0],
  });

  const turn = 2 * PI * (b - 5) * 0.9;
  const handY = max(top + 15, 42);
  const upsideDown = {
    move: [0, top - 63, 0],
    lh: [26, handY, 1, 0],
    rh: [94, handY, -1, 0],
    arms: [29, 0],
  };
  const spin = pose({
    ...upsideDown,
    hip: [2 * sin(turn), 0],
    lf: [56 - 25 * cos(turn), 157 - 6 * sin(turn), 0.4],
    rf: [64 + 25 * cos(turn), 157 + 6 * sin(turn), -0.4],
  });
  const freeze = pose({ ...upsideDown, hip: [-6, 0], lf: [22, 152, 0.6], rf: [76, 150, -1.5] });
  const crossedArms = pose({
    hip: [-6, 2],
    chest: [2, 1],
    head: [2, 0, 8],
    lh: [72, 102, 1.2, 0],
    rh: [48, 104, -1.2, 0],
    lf: [42, 158, 1],
    rf: [84, 158, -1],
  });

  const down = ease((b - 4) / 2);
  const up = ease((b - 12) / 2);
  let now = blend(steps, spin, down);
  now = blend(now, freeze, ease(b - 10));
  now = blend(now, crossedArms, up);
  now = blend(now, steps, ease(b - 15));
  return { ...now, move: [now.move[0], now.move[1], 180 * (down + up)] };
};

interface DanceInfo {
  /** The measured tempo of the music in public/audio, which has the name of the dance. */
  bpm: number;
  /** Seconds into the file, on a beat, where the tempo is steady from there on. */
  musicFrom: number;
  /** `top` is how high up the head or hat reaches. */
  pose: (beat: number, top: number) => Pose;
}

/** Beats of music before it repeats. Every dance fits a whole number of times. */
export const LOOP_BEATS = 32;

export const DANCES: Record<Dance, DanceInfo> = {
  noodleArms: { bpm: 180.04, musicFrom: 0.477, pose: noodleArms },
  floss: { bpm: 179.98, musicFrom: 0.028, pose: floss },
  bodyWave: { bpm: 108.94, musicFrom: 0.208, pose: bodyWave },
  fastFeet: { bpm: 182.34, musicFrom: 0.288, pose: fastFeet },
  moonwalk: { bpm: 113.4, musicFrom: 0.06, pose: moonwalk },
  backflip: { bpm: 181.72, musicFrom: 0.128, pose: backflip },
  headSpin: { bpm: 180.7, musicFrom: 8.04, pose: headSpin },
};
