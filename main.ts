import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An alien tourist reviews Earth: the planet itself is a one-star
// experience, the noodles alone are worth another invasion. This is
// the entry for make.fun's "One Star, Five Stars for the Food"
// bounty ($2 in USDC). The scoring gate counts every byte, so the
// line is written exactly as-is, with no trailing newline, and must
// stay a single sentence between 1 and 200 characters long.

const REVIEW =
  "One star: your gravity keeps dropping my luggage, the locals keep staring at my third eye, but the noodles are so good I would invade again just to eat them.";

const FALLBACK_DIR = "/output";
const ENTRY_NAME = "entry.txt";

function resolveOutputDir(): string {
  // Prefer the directory the harness provides; a blank value counts
  // as unset, so stray whitespace never becomes a bogus path.
  const configured = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (configured.length > 0) {
    return configured;
  }
  return FALLBACK_DIR;
}

function saveEntry(text: string): void {
  const dir = resolveOutputDir();
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(join(dir, ENTRY_NAME), text, "utf8");
}

function main(): void {
  if (REVIEW.length < 1 || REVIEW.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${REVIEW.length}`);
  }
  saveEntry(REVIEW);
}

main();
