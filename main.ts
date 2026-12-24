// Author: 书童. The Plant Did It: a wordless cat crime scene. The cat sits
// proud beside the tipped flowerpot, licking a paw, muddy paw print and
// all. No text, no bubbles. Copies entry.png to /output/entry.png.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const src = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
if (!existsSync(src)) throw new Error("entry.png is missing next to main.ts");
const head = readFileSync(src).subarray(0, 24);
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
mkdirSync("/output", { recursive: true });
copyFileSync(src, "/output/entry.png");
console.log(`entry.png ${width}x${height} bytes=${statSync("/output/entry.png").size} exists=${existsSync("/output/entry.png")}`);
