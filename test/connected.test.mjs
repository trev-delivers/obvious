/* The engineer skill's connected.mjs: obvious passes, and an app with its
   own copies of obvious's code fails with each one named. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const script = join(root, ".claude", "skills", "engineer", "scripts", "connected.mjs");
const run = (repo) => {
  try {
    return { code: 0, out: execFileSync(process.execPath, [script, repo, "--obvious", root, "--json"], { encoding: "utf8" }) };
  } catch (err) {
    return { code: err.status, out: err.stdout };
  }
};
const failed = (out) => JSON.parse(out).results.filter((r) => r.status === "FAIL").map((r) => r.what);

test("obvious is connected to itself", () => {
  const { code, out } = run(root);
  assert.equal(code, 0, failed(out).join("\n"));
});

test("an app with its own copies fails, naming each", () => {
  const app = mkdtempSync(join(tmpdir(), "connected-"));
  try {
    cpSync(join(root, "dist"), join(app, "ds"), { recursive: true });
    mkdirSync(join(app, "scripts"));
    for (const s of ["audit-ds.mjs", "sync-ds.mjs", "sync-skills.mjs"]) cpSync(join(root, "scripts", s), join(app, "scripts", s));
    mkdirSync(join(app, "src"));
    writeFileSync(join(app, "src", "site.js"), "function cssMs(v, f){ return f }\n/* transitions.dev's confetti */\n");
    writeFileSync(join(app, "src", "site.css"), ".t-chip{color:red}\n");
    writeFileSync(join(app, "package.json"), JSON.stringify({ scripts: { check: "node --test" } }));
    const { code, out } = run(app);
    assert.equal(code, 1);
    const f = failed(out).join("\n");
    assert.match(f, /Private copies of obvious's behaviours/);
    assert.match(f, /came from somewhere else/);
    assert.match(f, /old t- class names/);
    assert.match(f, /Shared skills are out of date/);
    assert.match(f, /doesn't run everything/);
    assert.match(f, /No CI workflow/);
    assert.doesNotMatch(f, /ds\/ differs/);
  } finally {
    rmSync(app, { recursive: true, force: true });
  }
});

test("a repo that opts out of the shared skills passes without them, and fails with a copy", () => {
  const app = mkdtempSync(join(tmpdir(), "connected-optout-"));
  try {
    cpSync(join(root, "dist"), join(app, "ds"), { recursive: true });
    mkdirSync(join(app, "scripts"));
    for (const s of ["audit-ds.mjs", "sync-ds.mjs"]) cpSync(join(root, "scripts", s), join(app, "scripts", s));
    mkdirSync(join(app, ".claude"));
    writeFileSync(join(app, ".claude", "no-shared-skills"), "Public site.\n");
    writeFileSync(join(app, "package.json"), JSON.stringify({ scripts: { check: "node scripts/sync-ds.mjs --check && node scripts/audit-ds.mjs . --max 0" } }));
    let f = failed(run(app).out).join("\n");
    assert.doesNotMatch(f, /skills/i);
    cpSync(join(root, ".claude", "skills", "engineer"), join(app, ".claude", "skills", "engineer"), { recursive: true });
    f = failed(run(app).out).join("\n");
    assert.match(f, /opts out of the shared skills but has copies/);
  } finally {
    rmSync(app, { recursive: true, force: true });
  }
});

test("sync-skills does nothing in a repo that opts out", () => {
  const app = mkdtempSync(join(tmpdir(), "sync-optout-"));
  try {
    mkdirSync(join(app, ".claude"));
    writeFileSync(join(app, ".claude", "no-shared-skills"), "Public site.\n");
    const out = execFileSync(process.execPath, [join(root, "scripts", "sync-skills.mjs"), "--check"], { cwd: app, encoding: "utf8", env: { ...process.env, DS_LOCAL: root } });
    assert.match(out, /takes no shared skills/);
    assert.ok(!existsSync(join(app, ".claude", "skills")));
  } finally {
    rmSync(app, { recursive: true, force: true });
  }
});
