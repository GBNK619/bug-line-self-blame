import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

void dirname(fileURLToPath(import.meta.url));

const fragments = [
  "Photos vanished right after I tapped Delete All ",
  "to check whether Delete All meant all",
];

function buildEntry(parts) {
  return parts.join("");
}

function validateEntry(lines) {
  if (!Array.isArray(lines) || lines.length !== 1) {
    throw new Error("Entry must contain exactly one line");
  }
  const [line] = lines;
  if (line.length !== 85) {
    throw new Error(`Entry must be 85 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must not contain line breaks");
  }
  if (Buffer.byteLength(line, "utf8") !== 85) {
    throw new Error("Entry must be 85 UTF-8 bytes");
  }
  return line;
}

const lines = [buildEntry(fragments)];
const entry = validateEntry(lines);
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), entry, { encoding: "utf8" });
