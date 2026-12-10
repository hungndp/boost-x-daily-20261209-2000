// boost-x-daily-20261209-2000 — hand the grader the list of X posts.
//
// The whole job of this program is deliberately small: take POSTS.json
// from the bot directory, sanity-check its shape, and place an exact
// copy in the output directory. Scoring happens elsewhere, from the
// posts themselves; nothing written here is scored. So the code stays
// boring on purpose: Node standard library only, no network, no clock,
// no randomness — two runs over the same input write the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository files live when the grader runs us, and where
// the copy has to land. Both can be overridden for a local dry run.
const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A post address is an x.com (or the older twitter.com) status URL:
// a handle, the word "status", and a numeric id, nothing fancier.
const STATUS_URL =
  /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  throw new Error(`POSTS.json: ${message}`);
}

// Read the raw bytes first. The copy we emit must match the input
// byte-for-byte, so we keep the original buffer around instead of
// re-serialising the parsed value (which could reorder keys or
// change spacing and quietly alter the file).
const raw: Buffer = readFileSync(join(botDir, "POSTS.json"));

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("top level must be an object");
}

const posts: unknown = (parsed as Record<string, unknown>).posts;

if (!Array.isArray(posts)) {
  fail('"posts" must be a list');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must hold 1 to 4 addresses, found ${posts.length}`);
}

for (const post of posts) {
  if (typeof post !== "string" || !STATUS_URL.test(post)) {
    fail(`not an X status address: ${String(post)}`);
  }
}

// Each address may appear only once: naming the same post twice
// would waste a slot and reads like a mistake, so refuse it here
// rather than handing the grader a list with a repeat in it.
const seen = new Set<string>();
for (const post of posts as string[]) {
  if (seen.has(post)) {
    fail(`duplicate post address: ${post}`);
  }
  seen.add(post);
}

// Shape is good. Make sure the output directory exists, then write
// the untouched bytes under the same name.
mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "POSTS.json");
writeFileSync(destination, raw);

// Read the copy back and compare it against the original bytes.
// If the two ever differ, something went wrong on the way out and
// it is better to fail loudly now than to hand in a mangled list.
const written: Buffer = readFileSync(destination);
if (!written.equals(raw)) {
  fail("output copy does not match the input byte-for-byte");
}

// Success is silent: no output, exit code 0.
process.exit(0);
