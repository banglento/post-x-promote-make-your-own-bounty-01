// Entry program for make.fun's post-x-promote-make-your-own-bounty-01 bounty.
//
// The entry itself is a single post on X (POST.json names it). This program
// has one job: hand that address to the grader by copying POST.json from the
// repository root into the output directory, byte for byte, so the house
// reads exactly the address that was committed. Before copying, it checks
// the file really does name an X post — a leftover placeholder or a mangled
// URL fails loudly here instead of being refused quietly at the gate.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no clock, nothing outside the repository: two runs on the same
// commit write the same bytes.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

let raw: string;
try {
  raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
} catch {
  console.error(`POST.json could not be read from ${botDir}`);
  process.exit(1);
}

let parsed: { url?: unknown };
try {
  parsed = JSON.parse(raw);
} catch {
  console.error('POST.json is not valid JSON');
  process.exit(1);
}

const postUrlPattern = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
if (typeof parsed.url !== 'string' || !postUrlPattern.test(parsed.url)) {
  console.error(`POST.json does not name an X post: ${String(parsed.url)}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POST.json'), raw);
