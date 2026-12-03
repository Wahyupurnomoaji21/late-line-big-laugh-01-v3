// Late Line, Big Laugh v3 — one funny excuse for being late to work.
//
// The joke: a GPS that keeps promising "ten minutes away". The narrator
// was stuck at ten minutes away for forty minutes, so by the GPS's own
// arithmetic they were on time four times over — before even leaving the
// house. A paradox anyone who has watched an ETA refuse to move will
// recognise instantly, and the punchline is the arithmetic itself.
//
// The program emits exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Every path is built from import.meta.url or the environment, because
// the grader runs this from a different working directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse, written fresh for this entry.
const LINE =
  "My GPS said ten minutes away for forty minutes, so I was technically on time four times before I even left the house.";

// Gate: a single line, 1-140 characters of non-whitespace UTF-8 text.
// Anything outside that range is a bug, not an entry — fail loudly.
const MIN_LEN = 1;
const MAX_LEN = 140;

function gate(line: string): void {
  const chars = [...line];
  if (chars.length < MIN_LEN || chars.length > MAX_LEN) {
    throw new Error(
      `entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

// Where the line goes: the grader's directory when provided, otherwise
// an "output" folder next to this file.
function destination(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  const dir =
    outDir !== undefined && outDir.trim() !== "" ? outDir : join(here, "output");
  return join(dir, "entry.txt");
}

gate(LINE);
const target = destination();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
