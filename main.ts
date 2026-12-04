// News Image — 4 December 2026 — make.fun entry
// "news-image-20261204"
//
// Writes one image to /output/entry.png (MAKEFUN_OUTPUT_DIR).
// The image is a newspaper front page summing up Friday 4 December 2026:
// Gulf shipping attacks lead, plus the Nvidia Senate hearing, the Gaza
// deployment, Russian strikes on Kyiv, and the return to Venezuela.
// Deterministic: no input, no network, no clock, no randomness — the same
// bytes on every run. The program simply copies the image the repo holds.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "frontpage.png"), join(outDir, "entry.png"));
