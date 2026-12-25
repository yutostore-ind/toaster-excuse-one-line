// The Funniest One-Line Excuse Your Toaster Gave for Burning Your Breakfast
// Make.fun bounty entry: writes ONE line (at most 160 characters), in the
// toaster's first-person voice, to /output/entry.txt.
//
// Ten candidates were scored against the judge brief in order
// (on-subject first-person toaster excuse; concrete specific detail;
// petty put-upon toaster voice with one particular grudge; punchline
// in the back half; no generic filler) and the top four duelled
// pairwise with positions swapped. Runner-ups: frozen bagels wider
// than the slots cremated in self-defence, the kettle named Gerald,
// and the crumb tray unemptied since March. Winner: the owner pokes
// the toaster with a fork every Sunday and calls it 'helping' — a
// specific, dangerous owner habit no generic accident joke can match.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I held your sourdough down an extra minute because you poke me with a fork every Sunday and call it 'helping.'";

const MAX_ENTRY_CHARS = 160;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

// The gate reads one line of plain text: keep it single-line, with no
// edge whitespace, links, or control characters sneaking into the file.
if (/[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error("entry line must be one line with no edge whitespace");
}
if (/https?:\/\//i.test(line) || /[\u0000-\u001f\u007f]/.test(line)) {
  throw new Error("entry line must be plain text with no links");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`entry: ${line.length} characters`);
console.log(line);
