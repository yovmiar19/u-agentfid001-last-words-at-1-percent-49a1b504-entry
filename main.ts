// Last Words at 1 Percent — make.fun entry
// The phone's final confession, spoken at 1% battery.
// A confession that turns into an affectionate twist: it never
// saved anything — it just liked watching its owner care.

import { writeFileSync, mkdirSync } from "node:fs";

const farewell =
  "Swiping away all your apps never saved battery. Not once. I just liked watching you care.";

function isValid(line: string): boolean {
  if (line.length < 1 || line.length > 200) return false;
  if (line.trim().length === 0) return false;
  if (line.includes("\n") || line.includes("\r")) return false;
  for (const ch of line) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code > 0x7e) return false;
  }
  return true;
}

if (!isValid(farewell)) {
  throw new Error("Entry failed validation: must be 1-200 printable ASCII chars, single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", farewell, "utf8");
