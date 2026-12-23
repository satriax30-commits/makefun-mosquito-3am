// The Mosquito That Found You at 3 A.M.: One Line
// Writes one funny line, spoken by the mosquito, to /output/entry.txt.
// Deterministic: no clock, no randomness — the same line on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sealed line. It names all three, in one breath:
//   time  -> "3:07"
//   place -> "above the laundry chair, below the ceiling fan"
//   bite  -> "your elbow, uncovered, reserved" (the turn: it was booked in advance)
const LINE =
  "3:07 a.m., above the laundry chair, below the ceiling fan — your elbow, uncovered, reserved.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Self-check: read it back and validate the gate plus the three named elements.
const back = readFileSync(OUT_PATH, "utf8");

const fail = (msg: string): never => {
  console.error(`self-check FAILED: ${msg}`);
  process.exit(1);
};

if (back !== LINE) fail("entry.txt does not match the sealed line");
if (back.trim().length === 0) fail("entry must not be only whitespace");
if (back.length < 1 || back.length > 100) {
  fail(`length ${back.length} is outside 1-100 characters`);
}
if (back.includes("\n")) fail("entry must be a single line");
if (/\s$/.test(back)) fail("entry must not end with whitespace");
if (!/\b3:07\b/.test(back)) fail("missing the exact time");
if (!/laundry chair/.test(back) || !/ceiling fan/.test(back)) {
  fail("missing the room detail");
}
if (!/elbow/.test(back)) fail("missing the bite spot");

console.log(`ok: ${back.length} chars -> ${OUT_PATH}`);
