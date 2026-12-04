// makefun-news-image-20261204
//
// Entry point for the news-image bounty. The artwork is a finished,
// committed PNG; this script's only job is to place a copy of it in the
// grader's output directory. No build step, no downloads, no dependencies.

// committed entry.png is 1024x1024, 408398 bytes — comfortably under the
// 1 MiB gate, so the copy below needs no resizing or compression.
const fs = require("node:fs");
const path = require("node:path");

const SCRIPT_DIR = path.dirname(__filename);
const SOURCE = path.join(SCRIPT_DIR, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const TARGET = path.join(OUT_DIR, "entry.png");

function fail(message) {
  console.error(`news-image-20261204: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(SOURCE)) {
  fail(
    `entry.png is missing next to main.ts — expected it at ${SOURCE}. ` +
      "The repo must contain the committed artwork before this script runs."
  );
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.copyFileSync(SOURCE, TARGET);

const bytes = fs.statSync(TARGET).size;
console.error(`news-image-20261204: wrote entry.png (${bytes} bytes) to ${OUT_DIR}`);
