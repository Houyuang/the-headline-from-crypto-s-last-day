// Runner for this make.fun entry.
//
// Behaviour contract:
//   - Locate entry.txt next to this script (never relative to the cwd).
//   - Copy its raw bytes to stdout, byte for byte, with no added newline.
//   - If the file cannot be read, explain on stderr and exit with code 1.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor the lookup to this module's own URL so the runner works from
// any working directory the caller happens to invoke it in.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

let payload: Buffer;
try {
  payload = readFileSync(entryPath);
} catch (cause) {
  // Keep the failure short and actionable: name the file we wanted.
  const detail = cause instanceof Error ? cause.message : String(cause);
  process.stderr.write(`main.ts: failed to read ${entryPath}: ${detail}\n`);
  process.exit(1);
}

// Write the buffer as-is; stdout receives exactly what is on disk.
process.stdout.write(payload);
