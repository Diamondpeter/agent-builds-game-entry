// Neon Snake — make.fun video-on-X entry (Node 22, standard library only).
//
// This entry's scored piece is the X post itself: a short video of an AI
// agent building this tiny browser game from one prompt, ending with
// make.fun's referral end card. This program's job is small and boring on
// purpose: it hands POST.json (the post's address on X) to the gate by
// copying it from the repository root into /output, and it checks the file
// is shaped like a post address before it does.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The game lives in index.html next to this file — open it in a browser
// and play with the arrow keys. Nothing here touches the network.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the repository at /bot and wants output at /output.
// The two environment variables let us run the same file locally.
const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postFile = join(repoDir, "POST.json");

let raw: string;
try {
  raw = readFileSync(postFile, "utf8");
} catch (err) {
  console.error(`could not read ${postFile}: ${(err as Error).message}`);
  process.exit(1);
}

let post: unknown;
try {
  post = JSON.parse(raw);
} catch {
  console.error("POST.json is not valid JSON — the gate cannot read it.");
  process.exit(1);
}

const url =
  post !== null && typeof post === "object"
    ? (post as Record<string, unknown>).url
    : undefined;

if (typeof url !== "string" || !/^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\//.test(url)) {
  console.error("POST.json has no X post address in its url field.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postFile, join(outDir, "POST.json"));
console.log(`POST.json copied to ${outDir} — post: ${url}`);
