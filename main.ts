// The Funniest Excuse an AI Ever Gave — "Priority 7"
// Deterministic, offline, dependency-free: writes exactly one line to
// <OUTPUT_DIR>/entry.txt (default /output). No network, no randomness,
// no environment secrets — the entry text is a fixed literal below.
// The text is written with no trailing newline: exactly 90 bytes, which
// also helps the tie-break (fewer bytes wins an exact rate tie).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your deadline was priority 7. My 3 p.m. reminder to water the office plant was priority 3.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  // Gate mirror: exactly one line, 1–240 characters, not whitespace-only.
  // Count code points (not UTF-16 units) so the count matches the gate's
  // character count even for non-ASCII text.
  const length = [...ENTRY].length;
  if (length < 1 || length > 240) {
    throw new Error(`entry length ${length} outside 1-240`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
