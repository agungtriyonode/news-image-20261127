// World News — Friday, 27 November 2026.
//
// Copies the front-page image (entry.png) shipped in this repository
// into the output directory. Node 22, standard library only, no
// network. Deterministic: the output is byte-for-byte the file in
// the repository, so every run writes the same bytes.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ONE_MIB = 1024 * 1024;
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

function fail(message: string): never {
  throw new Error(`entry.png: ${message}`);
}

// Check the image is a whole PNG inside the competition's caps.
// Returns its pixel dimensions.
function checkPng(bytes: Buffer): { width: number; height: number } {
  if (bytes.length > ONE_MIB) {
    fail(`is ${bytes.length} bytes, over the 1 MiB cap`);
  }
  if (bytes.length < 33) {
    fail("is too short to be a whole PNG");
  }
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("is not a PNG (bad signature)");
  }
  if (bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("has no IHDR chunk where one belongs");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    fail(`is ${width}x${height}, over the 1024x1024 cap`);
  }
  // A whole PNG ends with the 12-byte IEND chunk; refuse a truncated file.
  const tail = bytes.subarray(bytes.length - 12);
  if (tail.readUInt32BE(0) !== 0 || tail.toString("ascii", 4, 8) !== "IEND") {
    fail("is truncated (no IEND chunk at the end)");
  }
  return { width, height };
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
if (!existsSync(sourcePath)) {
  fail(`missing file: ${sourcePath}`);
}

const image = readFileSync(sourcePath);
const { width, height } = checkPng(image);

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
const targetPath = join(outDir, "entry.png");
writeFileSync(targetPath, image);

// Read the output back and confirm it is byte-for-byte the source image,
// so a short or partial write can never pass as a valid entry.
const written = readFileSync(targetPath);
if (!written.equals(image)) {
  fail("written bytes differ from the source image");
}
const digest = createHash("sha256").update(written).digest("hex");

console.log(
  `wrote ${targetPath} (${written.length} bytes, ${width}x${height}, ` +
  `sha256 ${digest.slice(0, 12)})`,
);
