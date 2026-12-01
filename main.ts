// Last Words at 1 Percent — make.fun entry (gate-2 revision).
// A dying phone's confession at 1% battery. The "At 1%, a confession:"
// frame names the moment as last words, so the line reads as the phone
// speaking its farewell rather than a remark on any ordinary day.
// The punchline is unchanged: the phone never saved anything —
// it just liked watching its owner care.
//
// Gate-2 note (Opus): the pre-revision line passed criteria 2-5 but was
// weak on criterion 1, the hard filter — nothing in it said the phone
// was dying, at 1%, or speaking last words. The added frame fixes that
// without touching the joke. "care" is kept deliberately: it gives the
// fond, smug turn; "try" would be meaner but flatter.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "At 1%, a confession: swiping away all your apps never saved battery. Not once. I just liked watching you care.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function passesGate(text: string): boolean {
  const printable = (c: string) => {
    const n = c.charCodeAt(0);
    return n >= 0x20 && n <= 0x7e;
  };
  return (
    text.length >= 1 &&
    text.length <= 200 &&
    text.trim().length > 0 &&
    !text.includes("\n") &&
    !text.includes("\r") &&
    [...text].every(printable)
  );
}

if (!passesGate(LAST_WORDS)) {
  console.error("gate check failed: entry must be 1-200 printable ASCII chars on one line");
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), LAST_WORDS, "utf8");
console.log(`wrote ${LAST_WORDS.length} chars to ${join(OUT_DIR, "entry.txt")}`);
