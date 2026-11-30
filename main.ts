// One Funny Line — make.fun entry
// Writes a single original one-liner to /output/entry.txt.
// The line: a setup (asking a smart speaker for a joke) with a payoff
// that lands on the last words — the speaker "doesn't get it", which is
// exactly why it understands the speaker's owner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked my smart speaker to tell me a joke, and it said 'I don't get it' \u2014 finally, a device that understands me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Local gate check, mirroring the sealed scorer: 1-200 chars, not
// only whitespace, and no leading/trailing whitespace to keep the
// line tight when read aloud.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim() !== LINE || LINE.trim().length === 0) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}
if (LINE.split(/\s+/).length < 10) {
  throw new Error("entry line too short to set up a joke");
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
