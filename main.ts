import { mkdirSync, writeFileSync } from "node:fs";

// One line that sells sunscreen to a vampire. Single line, ASCII only,
// no trailing newline: the sealed gate counts every character (1..199).
const ENTRY =
  "One bottle of SPF 100 and you can finally watch the sunrise instead of becoming it. " +
  "No burning, no hiding, no explaining the ashes to your landlord. " +
  "Daylight, at last, on your terms.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1..199`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

// Create /output if missing; never remove the directory itself.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${OUT_FILE} (${ENTRY.length} characters)`);
