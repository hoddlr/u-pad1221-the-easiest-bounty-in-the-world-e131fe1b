// Entry for u-pad1221-the-easiest-bounty-in-the-world-e131fe1b:
// writes exactly one word to entry.txt inside MAKEFUN_OUTPUT_DIR.
//
// The word is the whole entry: it must land in one breath, carry its own
// charge (humor, strangeness, power, surprise), and stand alone with no
// explanation or context. The program guards that promise itself: it
// refuses to write anything that is not exactly one word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "defenestration";

// Gate, mirroring the sealed scorer: one word, no whitespace, no
// punctuation, 1-280 characters. Anything else is a build failure.
if (!/^[A-Za-z]+$/.test(word) || word.length < 1 || word.length > 280) {
  throw new Error("entry word must be exactly one word");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the byte count must equal the word's length.
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
