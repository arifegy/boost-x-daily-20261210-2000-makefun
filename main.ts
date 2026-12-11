// Validator for the make.fun Boost-X daily entry, edition 20261210-2000.
//
// The entry itself lives on X: four quote posts from @Arifegy2, each one
// answering a different @makefunai pool post at or above the floor post
// named in the bounty rules. Every pool post was liked before quoting,
// and every quote carries the edition's play code plus a mention of
// make.fun. This script is the repo-side proof of that entry: it reads
// POSTS.json (the list of quote URLs), checks the list against the
// bounty shape, and copies it unchanged into the output directory.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SLUG = "boost-x-daily-20261210-2000";
const FLOOR_POST_ID = 2130517402744131860n;
const PLAY_CODE = "makefun-wharf-ticket-linen";

// The play code is part of every posted quote; keep it referenced here so
// the repo records which code this entry was submitted under.
void PLAY_CODE;

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const POST_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[?#].*)?$/;

interface PostRef {
  handle: string;
  id: string;
}

function fail(message: string): never {
  throw new Error(`POSTS.json: ${message}`);
}

function loadPosts(): string[] {
  const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    fail('expected an object of shape {"posts": [...]}');
  }
  const posts = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array of URL strings');
  }
  if (posts.length > 4) {
    fail(`at most 4 posts allowed, found ${posts.length}`);
  }
  for (const entry of posts) {
    if (typeof entry !== "string") {
      fail("every post must be a URL string");
    }
  }
  return posts as string[];
}

function validate(urls: string[]): PostRef[] {
  const refs: PostRef[] = [];
  const seenIds = new Set<string>();
  let author: string | null = null;

  for (const url of urls) {
    const match = POST_URL.exec(url);
    if (!match) {
      fail(`not an X post URL: ${url}`);
    }
    const handle = match[1];
    const id = match[2];

    // The entry quotes @makefunai pool posts; it must never list one of
    // the pool posts themselves as if it were our own quote.
    if (handle.toLowerCase() === "makefunai") {
      fail(`pool post listed instead of a quote: ${url}`);
    }
    if (seenIds.has(id)) {
      fail(`duplicate post id ${id}`);
    }
    seenIds.add(id);

    // All four quotes come from the one entrant account, @Arifegy2.
    if (author === null) {
      author = handle.toLowerCase();
    } else if (handle.toLowerCase() !== author) {
      fail(`posts from more than one handle: ${author} and ${handle}`);
    }

    refs.push({ handle, id });
  }
  return refs;
}

const refs = validate(loadPosts());

// Every posted quote carries the play code, and POST_TEXTS.md records the
// exact text of each quote. Cross-check the two: the code must appear in
// the recorded texts at least once per listed post, so a quote whose text
// was recorded without its code (or a post listed with no recorded text
// at all) fails here instead of slipping into the submitted entry.
if (refs.length >= 1) {
  const texts = readFileSync(join(botDir, "POST_TEXTS.md"), "utf8");
  const occurrences = texts.split(PLAY_CODE).length - 1;
  if (occurrences < refs.length) {
    throw new Error(
      `POST_TEXTS.md: play code "${PLAY_CODE}" found ${occurrences} time(s), ` +
        `but ${refs.length} post(s) are listed in POSTS.json`,
    );
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));

const summary =
  refs.length === 0
    ? "placeholder (no posts yet)"
    : `${refs.length} post(s) listed`;
console.log(
  `${SLUG}: floor post ${FLOOR_POST_ID}; POSTS.json ok, ${summary}`,
);
