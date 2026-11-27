// news-image-20261127: the entry program. It ships the front-page image
// drawn for Friday 27 November 2026 and writes it to the output directory
// the grader provides. No network, no dependencies, deterministic: the
// bytes written are exactly the bytes of entry.png in this repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const image = readFileSync(join(here, "entry.png"));

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), image);
