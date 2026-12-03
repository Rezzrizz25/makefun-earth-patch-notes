// Planet Earth v2.0 Patch Notes — make.fun entry
// Writes one patch-note line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. No trailing newline; output verified byte-for-byte.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fixed a bug where autocorrect changed correctly spelled words. It now changes them faster.";

// Gate (sealed scorer): /output/entry.txt is UTF-8 text of 1 to 180
// characters, not only white space, a single line. Each rule is checked
// on its own so a failure names exactly which rule broke.
type GateFailure = { rule: string; detail: string };

function checkGate(text: unknown): GateFailure | null {
  if (typeof text !== "string") {
    return { rule: "type", detail: "entry must be a string" };
  }
  if (text.length < 1) {
    return { rule: "min-length", detail: "entry must be at least 1 character" };
  }
  if (text.length > 180) {
    return { rule: "max-length", detail: `entry is ${text.length} chars, max 180` };
  }
  if (text.trim().length === 0) {
    return { rule: "non-blank", detail: "entry must not be only white space" };
  }
  if (text.includes("\n") || text.includes("\r")) {
    return { rule: "single-line", detail: "entry must contain no newline" };
  }
  return null;
}

function validate(text: string): void {
  const failure = checkGate(text);
  if (failure) {
    throw new Error(`gate (${failure.rule}): ${failure.detail}`);
  }
}

// One step: create the output dir, write the entry with no trailing
// newline, then read it back and re-run the gate on the read-back text
// so the file on disk — not just the in-memory string — is proven valid
// and byte-identical.
function writeVerified(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error("verify: read-back differs from entry text");
  }
  const failure = checkGate(back);
  if (failure) {
    throw new Error(`verify gate (${failure.rule}): ${failure.detail}`);
  }
  return outPath;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
validate(ENTRY);
const outPath = writeVerified(outDir, ENTRY);
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
