// Boost-X daily 20261210-2000 entry validator.
// Reads POSTS.json, checks the shape of the quote/reply list, and copies
// the file unchanged into the output directory. Deterministic output:
// the same input always produces the same bytes and the same log line.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SLUG = "boost-x-daily-20261210-2000";
const FLOOR_POST_ID = 2130517402744131860n;

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

type PostRef = { handle: string; id: string };

function parsePostUrl(raw: unknown): PostRef {
  if (typeof raw !== "string") {
    throw new Error("POSTS.json: every post must be a URL string");
  }
  const match = raw.match(
    /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[?#].*)?$/,
  );
  if (!match) {
    throw new Error(`POSTS.json: not an X post address: ${raw}`);
  }
  return { handle: match[1].toLowerCase(), id: match[2] };
}

function validate(posts: unknown): PostRef[] {
  if (!Array.isArray(posts)) {
    throw new Error('POSTS.json: expected {"posts": [...]}');
  }
  if (posts.length > 4) {
    throw new Error(`POSTS.json: at most 4 posts, found ${posts.length}`);
  }
  const refs = posts.map(parsePostUrl);
  const seen = new Set<string>();
  for (const ref of refs) {
    if (ref.handle === "makefunai") {
      throw new Error("POSTS.json: posts must not be @makefunai's own");
    }
    if (seen.has(ref.id)) {
      throw new Error(`POSTS.json: duplicate post id ${ref.id}`);
    }
    seen.add(ref.id);
  }
  const handles = new Set(refs.map((ref) => ref.handle));
  if (handles.size > 1) {
    throw new Error("POSTS.json: all posts must come from one X account");
  }
  return refs;
}

const sourcePath = join(botDir, "POSTS.json");
const parsed: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));
if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error('POSTS.json: expected {"posts": [...]}');
}
const refs = validate((parsed as { posts: unknown }).posts);

// While POSTS.json is still the placeholder, the drafts must be waiting
// with their play-code placeholder intact; once real posts are listed the
// drafts are history and this check steps aside.
if (refs.length === 0) {
  const drafts = readFileSync(join(botDir, "POST_TEXTS.md"), "utf8");
  const headings = drafts.match(/^## Draft \d/gm)?.length ?? 0;
  if (headings !== 4 || !drafts.includes("[PLAY_CODE]")) {
    throw new Error(`POST_TEXTS.md: expected 4 drafts with [PLAY_CODE], found ${headings}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));

const state = refs.length === 0 ? "placeholder (no posts yet)" : `${refs.length} post(s) listed`;
console.log(`${SLUG}: floor post ${FLOOR_POST_ID}; POSTS.json ok, ${state}`);
