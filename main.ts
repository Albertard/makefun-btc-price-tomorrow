// Bitcoin Price Tomorrow: One Number, One Reason
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Entry: one exact Bitcoin price in USD for the Binance BTC/USDT daily close
// at 00:00 UTC on 7 Dec 2026, plus one sentence of concrete reasoning.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes tomorrow at $42,000. Forced selling is still unwinding after the crash, so the price retests the December 4 low before buyers step back in.";

function gate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
