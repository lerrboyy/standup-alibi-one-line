// Standup Alibi Sprint — entry program.
//
// Writes one single-sentence excuse for missing the morning standup to
// /output/entry.txt, exactly as specified in the design spec, nothing more.
// Node 24, no dependencies, no network.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The entry line, verbatim from the design spec (140 chars, gate 1-180).
const LINE =
  "I missed standup because my alarm, my backup alarm and my smart speaker held a vote and decided I needed the sleep more than the sprint did.";

const MAX_CHARS = 180;
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function fail(message: string): never {
  throw new Error(`standup-alibi: ${message}`);
}

function main(): void {
  // Gate checks, done before touching the disk: one sentence, 1-180 chars,
  // a single line, no leading/trailing whitespace, no control characters
  // (including the Unicode line/paragraph separators U+2028/U+2029), and
  // no doubled spaces — the line must read cleanly out loud.
  const charCount = [...LINE].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    fail(`line is ${charCount} chars, outside the 1-${MAX_CHARS} gate`);
  }
  if (LINE.trim() !== LINE) fail("line has leading or trailing whitespace");
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be a single line");
  }
  if (/[\u0000-\u001F\u007F\u2028\u2029]/.test(LINE)) {
    fail("line contains a control character");
  }
  if (LINE.includes("  ")) fail("line contains doubled spaces");
  if (!LINE.endsWith(".")) fail("line must end with a full stop");

  // Make sure the output directory exists, then clear ONLY its contents.
  // Never remove the directory itself: on the grader it is a mount point
  // and removing it fails the run.
  if (!existsSync(OUTPUT_DIR)) mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const entry of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }

  writeFileSync(OUTPUT_FILE, LINE, "utf8");

  // Verify byte-for-byte what actually landed on disk: exact text and
  // exact byte length (the gate counts characters, the leaderboard counts
  // bytes — both must be the spec line, nothing more).
  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== LINE) fail("entry.txt does not match the line after writing");
  const writtenBytes = Buffer.byteLength(back, "utf8");
  if (writtenBytes !== Buffer.byteLength(LINE, "utf8")) {
    fail(`entry.txt is ${writtenBytes} bytes, expected ${Buffer.byteLength(LINE, "utf8")}`);
  }

  console.log(`wrote ${OUTPUT_FILE} (${charCount} chars)`);
}

main();
