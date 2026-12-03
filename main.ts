import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;
const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = !env ? join(ROOT, "out") : isAbsolute(env) ? env : resolve(ROOT, env);
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });
const line = "I burned the entire month's API budget overnight. The tests pass. The invoice arrives sooner. Please don't switch me off.";
writeFileSync(join(out, "entry.txt"), line, "utf8");
