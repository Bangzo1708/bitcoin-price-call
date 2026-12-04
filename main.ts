// Bitcoin Price Call: One Number, One Case
// Entry program for make.fun competition
// u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// The forecast below is a fixed text, written at build time from live
// market facts checked on 4 Dec 2026 ~10:08 WIB (03:08 UTC):
//   BTC/USD $52,405, down 11.6% in the last 24h — a sharp sell-off day.
//   Target hour: 21:00 WIB (14:00 UTC) on 5 Dec 2026, ~35 hours ahead.
//
// Why $54,000: after an 11.6% flush the sellers are spent and dip buyers
// defend the $52,000 round level. A 3% relief bounce off the flush low is
// $52,405 x 1.03 = $53,977, which lands on the $54,000 round number, so the
// bounce size itself produces the call. The invalidation is a daily close
// under $52,000, which would mean the $52,000 defence failed and the
// bounce thesis is dead.
//
// The program does no network access, reads no files and no secrets. It
// writes exactly one deterministic text to <output dir>/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The forecast text. One price, one timing, one reason, one invalidation.
const FORECAST: string =
  "BTC $54,000 at 21:00 WIB 5 Dec. After an 11.6% flush to $52,405, " +
  "sellers are spent and dip buyers defend the $52,000 round level; a 3% " +
  "relief bounce fits the day's range. A daily close under $52,000 breaks " +
  "the call.";

// Gate limits from the competition rules: entry.txt must be UTF-8 text
// of 1 to 280 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

/**
 * Count characters the way the gate does: Unicode code points, so a
 * multi-byte character still counts as one character.
 */
function charCount(text: string): number {
  return [...text].length;
}

/**
 * Validate the forecast against the gate before writing anything.
 * Fails loudly instead of producing an entry the scorer would reject.
 */
function validateForecast(text: string): void {
  const count = charCount(text);
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(
      `Forecast is ${count} characters, outside the gate of ` +
        `${MIN_CHARS}-${MAX_CHARS} characters.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Forecast is only whitespace.");
  }
  // The judge's first criterion: the text must name a specific price AND
  // the target hour. Catch a draft that lost either one before it ships.
  if (!/\$\d[\d,]*/.test(text)) {
    throw new Error("Forecast names no dollar price.");
  }
  if (!text.includes("21:00 WIB 5 Dec")) {
    throw new Error("Forecast does not name the target hour.");
  }
}

/**
 * Resolve the output directory. The grader runs with /output; local runs
 * can point elsewhere with OUTPUT_DIR so nothing is written outside a
 * scratch directory by accident.
 */
function outputDir(): string {
  return process.env.OUTPUT_DIR || "/output";
}

function main(): void {
  validateForecast(FORECAST);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, FORECAST, "utf8");
  console.log(
    `Wrote ${charCount(FORECAST)}-character forecast to ${target}`,
  );
}

main();
