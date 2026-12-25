// Ticket in One Breath — the whole visit, Visitor 86/100, it stays.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");
const chars = [...entry].length;
if (chars < 1 || chars > 1000 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`entry ok: ${chars} characters written to /output/entry.txt`);
