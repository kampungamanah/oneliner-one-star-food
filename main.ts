import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Earth by an alien tourist, food compliment included.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No trailing newline: the gate counts every character (1 to 200).
// One sentence; the turn lands in the last few words.
const line = "One star: your gravity keeps dropping my luggage, the locals keep staring at my third eye, but the noodles are so good I would invade again just to eat them.";
for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line);
  } catch {}
}
