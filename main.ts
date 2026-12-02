// Entry for make.fun's "Name the Final Boss" bounty.
// The program writes one final-boss name, one to three words and under
// 60 characters, to entry.txt in the output directory. It runs under
// Node 22, uses only the standard library, and makes no network requests.
// The grader runs it twice with MAKEFUN_OUTPUT_DIR set to an empty directory.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Compiler of Sorrows";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 60) {
  throw new Error(`entry must be 1 to 60 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
const words = ENTRY.trim().split(/\s+/);
if (words.length < 1 || words.length > 3) {
  throw new Error(`entry must be 1 to 3 words, got ${words.length}`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
