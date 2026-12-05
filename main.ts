// News Image — Friday 4 December 2026 — make.fun entry
// Competition slug: "news-image-20261204"
//
// The entry is a newspaper front page, "THE WORLD", summing up the world
// news of Friday 4 December 2026: 28 stories across 6 continents.
// Lead story: attacks surge on the Gulf shipping route (tankers in the
// Strait of Hormuz at dusk, with a world map strip). Below the fold:
// Nvidia's chief admits chip smuggling at a Senate hearing, Russian
// strikes hit a Kyiv shopping centre, a 500-strong force to deploy to
// Gaza within two months, an exiled leader returns to Venezuela,
// Trump signs a permitting overhaul, Bitcoin's sharpest sell-off in
// four years, the Gaia telescope maps the Milky Way, and Serbia's
// ruling party to boycott the presidential election — plus "The Day
// in Brief" with 18 more stories.
//
// This program writes the image to /output/entry.png (or the directory
// named by MAKEFUN_OUTPUT_DIR). It simply copies the front page the
// repository holds — frontpage.png, the 1024×1024 PNG — to entry.png:
// no network, no clock, no randomness, so running it twice produces
// identical bytes.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "frontpage.png"), join(outDir, "entry.png"));
