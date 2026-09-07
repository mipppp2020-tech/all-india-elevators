#!/usr/bin/env node
/**
 * Spec 01 negative test: "a literal hex, px, dp or ms in `app/` or
 * `components/` fails lint and fails the build."
 *
 * Scope note (logged as G21 in ../../../context/current-issues.md): this
 * repo's screens (src/pages/**) and most of src/components/** were built
 * before this token system existed and are full of pre-existing literals.
 * Turning this into a hard, whole-tree build gate today would brick
 * `pnpm build`/`pnpm check` over code this spec is explicitly out of scope
 * for ("Out of scope: any component, any screen"). So:
 *
 *   node scripts/check-token-literals.mjs            -> report mode (default)
 *   node scripts/check-token-literals.mjs --strict PATH [PATH...]
 *                                                     -> fail on any match
 *
 * New code should always be run in --strict mode against the paths it
 * touches (see package.json's "check:tokens:new" for the paths this spec
 * introduced). Turning --strict on for the whole tree is the follow-up
 * tracked in current-issues.md, not a decision this script makes.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;

const TARGET_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".css"]);

// Token definition files are the one place literals are allowed to live —
// everything else must reference them through a var()/token import.
const ALLOWED_LITERAL_FILES = [
  "src/styles/tokens/primitives.css",
  "src/styles/tokens/lifecycle.css",
  "src/styles/tokens/lifecycle.ts",
  "src/styles/tokens/sunlight.css",
  "src/styles/tokens/slate.css",
  "src/styles/tokens/premium.css",
  "src/styles/tokens/command.css",
  "src/styles/tokens/executive.css",
];

const HEX_RE = /#(?:[0-9a-fA-F]{3}){1,2}\b/g;
const PX_RE = /\b\d+(?:\.\d+)?(px|dp)\b/g;
const MS_RE = /\b\d+(?:\.\d+)?ms\b/g;

function walk(path, out = []) {
  const stat = statSync(path);
  if (stat.isFile()) {
    if (TARGET_EXTENSIONS.has(extname(path))) out.push(path);
    return out;
  }
  for (const entry of readdirSync(path)) {
    if (entry === "node_modules" || entry === "dist") continue;
    const full = join(path, entry);
    const entryStat = statSync(full);
    if (entryStat.isDirectory()) {
      walk(full, out);
    } else if (TARGET_EXTENSIONS.has(extname(full))) {
      out.push(full);
    }
  }
  return out;
}

function relPath(absPath) {
  return absPath.replace(ROOT, "");
}

function findLiterals(content) {
  const matches = [];
  for (const re of [HEX_RE, PX_RE, MS_RE]) {
    for (const m of content.matchAll(re)) matches.push(m[0]);
  }
  return matches;
}

function main() {
  const args = process.argv.slice(2);
  const strict = args.includes("--strict");
  const paths = args.filter((a) => a !== "--strict");
  const scanRoots = (paths.length > 0 ? paths : ["src/pages", "src/components"]).map(
    (p) => join(ROOT, p),
  );

  const violations = [];
  for (const root of scanRoots) {
    let files;
    try {
      files = walk(root);
    } catch {
      continue;
    }
    for (const file of files) {
      const rel = relPath(file);
      if (ALLOWED_LITERAL_FILES.some((allowed) => rel.endsWith(allowed))) continue;
      const content = readFileSync(file, "utf8");
      const literals = findLiterals(content);
      if (literals.length > 0) {
        violations.push({ file: rel, count: literals.length, sample: literals.slice(0, 5) });
      }
    }
  }

  if (violations.length === 0) {
    console.log("check-token-literals: no literal hex/px/dp/ms found in scanned paths.");
    return;
  }

  console.log(`check-token-literals: ${violations.length} file(s) with literal values:`);
  for (const v of violations) {
    console.log(`  ${v.file} — ${v.count} match(es), e.g. ${v.sample.join(", ")}`);
  }

  if (strict) {
    console.error(
      "\ncheck-token-literals --strict: failing build — literal hex/px/dp/ms " +
        "values are not permitted; resolve through an --aiec-* token instead.",
    );
    process.exit(1);
  } else {
    console.log(
      "\nRunning in report mode (pre-existing screens are not yet migrated — " +
        "see current-issues.md G21). Pass --strict PATH to enforce on new code.",
    );
  }
}

main();
