// news-image-20261127: the entry program. It ships the front-page image
// drawn for Friday 27 November 2026 and writes it to the output directory
// the grader provides. No network, no dependencies, deterministic: the
// bytes written are exactly the bytes of entry.png in this repository.
// After writing, it re-reads the output and refuses to finish on a
// mismatch — a corrupt copy fails loudly instead of being graded.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const image = readFileSync(join(here, "entry.png"));

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, image);

const written = readFileSync(outPath);
if (!written.equals(image)) {
  throw new Error("entry.png output does not match the repository image");
}
