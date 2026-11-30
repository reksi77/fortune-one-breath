// Fortune in One Breath — make.fun bounty entry
// u-carbon-forge-fortune-in-one-breath-c5dd8626
//
// Writes ONE fortune-cookie line to /output/entry.txt.
// The gate: UTF-8 text, 1 to 80 characters, not only whitespace.
// The judge: pairwise, most important first —
//   1. reads as a single-sentence fortune cookie for a human living in 2026
//   2. says something wise that still holds a week later
//   3. is memorable: rhythm, image or turn of phrase, no gimmick
//   4. speaks to a life in 2026: screens, speed, uncertainty, change
//   5. leaves generous counsel, not a scolding or a slogan
//
// The line: the group chat (screens, speed, 2026) scrolls on without you,
// but the friend who needs you will not. Generous counsel — show up for
// the person, not the feed. Warm register, one concrete image, one twist.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const FORTUNE =
  "The group chat will scroll on without you; the friend who needs you will not.";

const outDir = "/output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });

// Gate validation, byte-exact: exactly one sentence, 1-80 chars,
// no trailing newline, no leading/trailing whitespace.
const chars = [...FORTUNE];
if (chars.length < 1 || chars.length > 80) {
  throw new Error(`fortune is ${chars.length} characters, gate needs 1-80`);
}
if (FORTUNE.trim() !== FORTUNE) {
  throw new Error("fortune has leading or trailing whitespace");
}
if ((FORTUNE.match(/\./g) ?? []).length !== 1 || !FORTUNE.endsWith(".")) {
  throw new Error("fortune must be exactly one sentence ending in a period");
}
if (/[\r\n]/.test(FORTUNE)) {
  throw new Error("fortune must be a single line with no newline inside");
}
const byteLen = Buffer.byteLength(FORTUNE, "utf8");
if (byteLen > 80) {
  throw new Error(`fortune is ${byteLen} bytes, gate needs at most 80 characters`);
}

writeFileSync(outPath, FORTUNE, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the line.
const written = readFileSync(outPath, "utf8");
if (written !== FORTUNE) {
  throw new Error("entry.txt on disk differs from the fortune line");
}
console.log(`wrote ${chars.length} characters (${byteLen} bytes) to ${outPath}`);
