// node --test check-slop.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkText } from "../.claude/skills/no-slop/scripts/check-slop.mjs";

const rules = (text, opts) => checkText(text, opts).map((f) => f.rule);

test("plain, decided markup comes back clean", () => {
  for (const line of [
    `<h2>Before Cleo</h2>`,
    `<p>I've been at Cleo for 6 years.</p>`,
    `.card{border-radius:var(--ds-radius-m);color:var(--ds-text)}`,
    `<a href="/work">See the 2024 work</a>`,
  ]) assert.deepEqual(checkText(line), [], line);
});

test("the generated hero is caught", () => {
  const found = rules([
    `<section className="bg-gradient-to-br from-indigo-500 to-purple-600">`,
    `<span className="rounded-full px-3 py-1 text-xs">✨ New</span>`,
    `<p className="uppercase tracking-widest">// features</p>`,
    `<h1>Unlock your <em>potential</em></h1>`,
    `<a className="hover:-translate-y-1">Get started</a>`,
    `<p>Trusted by 10,000+ teams. Jane Doe, Acme Inc</p>`,
  ].join("\n"));
  for (const r of ["ai-purple", "gradient-wash", "pill-badge", "sparkles", "emoji", "tracked-caps",
    "code-breadcrumb", "italic-accent", "hype-words", "hover-lift", "vague-action", "round-stat", "placeholder-proof"])
    assert.ok(found.includes(r), r);
});

test("comments aren't findings", () => {
  assert.deepEqual(rules("/* the grain sits over the hero, Sparkles aside */", { type: "css" }), []);
  assert.deepEqual(rules("<!-- Unlock later -->"), []);
  assert.deepEqual(rules("// Unlock the gate", { type: "js" }), []);
  assert.ok(rules(`const url = "https://example.com"; <h1>Supercharge</h1>`, { type: "js" }).includes("hype-words"));
});

test("slop-ok, --allow and --soft", () => {
  assert.deepEqual(rules("nav{backdrop-filter:blur(8px)} /* slop-ok: sits over scrolling content */"), []);
  assert.deepEqual(rules("nav{backdrop-filter:blur(8px)}", { allow: ["glass"] }), []);
  assert.deepEqual(rules("a{background:radial-gradient(red,blue)}", { soft: true }), []);
});

test("counts only fire when something is everywhere", () => {
  assert.ok(!rules(".a{border:1px solid}\n".repeat(10)).includes("borders"));
  assert.ok(rules(".a{border:1px solid}\n".repeat(40)).includes("borders"));
});
