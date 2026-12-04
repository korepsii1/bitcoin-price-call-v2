// Bitcoin Price Call v2 — copies the judged one-number call to the output
// directory. The grader runs `node /bot/main.ts` with cwd `/` and the repo
// mounted read-only at /bot, so every path is resolved from this file's own
// location (or MAKEFUN_BOT_DIR), never from the working directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const call = readFileSync(resolve(repoRoot, "entry.txt"), "utf8");
if (call.trim().length === 0) {
  throw new Error("entry.txt is empty");
}
mkdirSync(outputRoot, { recursive: true });
writeFileSync(resolve(outputRoot, "entry.txt"), call, "utf8");
