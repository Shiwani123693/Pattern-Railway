// levels.jsx
import "../puzzle.css";
// Utility to create unique IDs
export const pieceId = (p) => `${p.kind}:${p.key}`;

// ---- Piece creators ----
const dir = (key, glyph, label) => ({ kind: "direction", key, glyph, label });
const col = (key, color, label) => ({ kind: "color", key, color, label });
const shp = (key, glyph, label) => ({ kind: "shape", key, glyph, label });
const rot = (key, deg, label) => ({ kind: "rotation", key, deg, label });
const mix = (key, glyph, color, label) => ({
  kind: "mixed",
  key,
  glyph,
  color,
  label,
});

// ---- Helpers ----
function repeatTrack(block, length) {
  const out = [];
  for (let i = 0; i < length; i++) {
    out.push(block[i % block.length]);
  }
  return out;
}

function mirrorTrack(half, center) {
  const left = half;
  const right = [...half].reverse();
  return center ? [...left, center, ...right] : [...left, ...right];
}

function withMissing(track, missingIndices) {
  return { track, missingIndices };
}

// ---- Directions ----
const NE = dir("NE", "↗", "Northeast");
const SE = dir("SE", "↘", "Southeast");
const SW = dir("SW", "↙", "Southwest");
const NW = dir("NW", "↖", "Northwest");

// ---- Colors ----
const RED = col("red", "#D6544B", "Red");
const AMBER = col("amber", "#D9A441", "Amber");
const TEAL = col("teal", "#3FA79A", "Teal");
const VIOLET = col("violet", "#8E6FC9", "Violet");

// ---- Shapes ----
const SQUARE = shp("square", "■", "Square");
const CIRCLE = shp("circle", "●", "Circle");
const TRIANGLE = shp("triangle", "▲", "Triangle");
const DIAMOND = shp("diamond", "◆", "Diamond");

// ---- Rotation ----
const ROT0 = rot(0, 0, "Level (0°)");
const ROT90 = rot(90, 90, "Quarter (90°)");
const ROT180 = rot(180, 180, "Half (180°)");
const ROT270 = rot(270, 270, "Three-quarter (270°)");

// ---- Mixed (Level 6 FIXED) ----
const MIX_A = mix("A", "↗", "#D6544B", "Red NE");
const MIX_B = mix("B", "↘", "#D9A441", "Amber SE");
const MIX_C = mix("C", "↗", "#3FA79A", "Teal NE");

// ---- Tracks ----
const level1Track = repeatTrack([NE, SE], 8);
const level2Track = repeatTrack([RED, AMBER, TEAL], 9);
const level3Track = repeatTrack([SQUARE, CIRCLE, TRIANGLE], 9);
const level4Track = repeatTrack([ROT0, ROT90, ROT180, ROT270], 8);
const level5Track = mirrorTrack([CIRCLE, SQUARE, TRIANGLE], DIAMOND);
const level6Track = repeatTrack([MIX_A, MIX_B, MIX_C], 9);

// ---- LEVELS ----
export const LEVELS = [
  {
    id: 1,
    title: "Compass Crossing",
    subtitle: "Direction pattern",
    description:
      "Northeast and Southeast alternate. Fix the broken zig-zag.",
    ...withMissing(level1Track, [2, 5, 7]),
    palette: [NE, SE, SW, NW],
  },
  {
    id: 2,
    title: "Signal Row",
    subtitle: "Colour pattern",
    description: "Red, amber, teal repeat. Fill missing lanterns.",
    ...withMissing(level2Track, [1, 3, 6, 8]),
    palette: [RED, AMBER, TEAL, VIOLET],
  },
  {
    id: 3,
    title: "Foundry Sleepers",
    subtitle: "Shape pattern",
    description: "Square, circle, triangle repeat.",
    ...withMissing(level3Track, [1, 4, 5, 7]),
    palette: [SQUARE, CIRCLE, TRIANGLE, DIAMOND],
  },
  {
    id: 4,
    title: "Turning Semaphore",
    subtitle: "Rotation pattern",
    description: "0°, 90°, 180°, 270° rotation sequence.",
    ...withMissing(level4Track, [1, 3, 4, 6]),
    palette: [ROT0, ROT90, ROT180, ROT270],
  },
  {
    id: 5,
    title: "Mirror Bridge",
    subtitle: "Symmetry pattern",
    description: "Mirror symmetry around the center.",
    ...withMissing(level5Track, [1, 3, 5]),
    palette: [SQUARE, CIRCLE, TRIANGLE, DIAMOND],
  },
  {
    id: 6,
    title: "Dual Points",
    subtitle: "Mixed pattern",
    description: "Each piece has color + direction.",
    ...withMissing(level6Track, [1, 2, 5, 6]),
    palette: [MIX_A, MIX_B, MIX_C],
  },
];