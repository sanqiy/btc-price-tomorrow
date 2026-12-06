import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 280;

const LINE =
  "$44,150 — BTC reclaimed $43,000 after the weekend dip and is pressing the $44,000 shelf where short stops cluster; a clean break should squeeze it to $44,150.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.trim() !== text) throw new Error("entry has leading or trailing whitespace");
  if (!/^\$\d{1,3}(,\d{3})+ — /.test(text)) {
    throw new Error("entry must start with one exact USD price, then an em dash");
  }
}

validate(LINE);

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n");
