#!/usr/bin/env node
/**
 * Flags the mechanical signs of AI-made design in HTML, CSS, JSX, TSX, Vue,
 * Svelte and Astro: the defaults a model reaches for when nobody has made a
 * decision. It only finds what a regex can find. A clean run doesn't mean the
 * design is any good: look at it as well (see SKILL.md, "Before you hand it
 * over").
 *
 *   node check-slop.mjs src/ index.html        # files and folders
 *   node check-slop.mjs --soft src/            # only the strong tells
 *   node check-slop.mjs --allow inter,glass .  # rules this project has decided on
 *   node check-slop.mjs --json src/            # machine-readable
 *
 * Exits 1 if it finds anything, 0 if not, 2 on bad arguments.
 *
 * Every finding has a level. "tell" is a strong sign (gradient text, an emoji
 * in a button, a sparkles icon). "check" is a softer one that's sometimes the
 * right call (a radial gradient, Inter, a pill). Look at it and keep it if
 * you can say why it's there. --soft reports tells only.
 *
 * Decided on purpose? Put "slop-ok" in a comment on the line, with a reason:
 *   background-clip: text; /* slop-ok: the logo's own gradient * /
 *   <h1>…</h1> <!-- slop-ok: brand name ends in a full stop -->
 * or pass the rule's name to --allow. The rule names are in the output.
 *
 * Counts are reported per file when something is everywhere (borders,
 * rounded corners, opacity tints, monospace), because one is fine and 40 is
 * the tell.
 *
 * Single file, Node built-ins only, so it can be copied into any project.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";
import { pathToFileURL } from "node:url";

// ------------------------------------------------------------------ the rules

/** [name, level, pattern, hint]. Patterns run line by line. */
const RULES = [
  // Type
  ["gradient-text", "tell", /background-clip:\s*text|-webkit-background-clip:\s*text|\bbg-clip-text\b/i,
    "solid colour; let weight and size do the work"],
  ["tracked-caps", "tell", /\buppercase\b[^"'`\n]{0,80}\btracking-(?:wide|wider|widest|\[)|\btracking-(?:wide|wider|widest|\[)[^"'`\n]{0,80}\buppercase\b/,
    "an eyebrow: sentence case, no tracking, or cut the label"],
  ["instrument-serif", "tell", /Instrument[ _+-]?Serif/i,
    "the 2025 default display serif: pick a face for this product, or use the system's"],
  ["default-face", "check", /\b(?:Inter|Geist|Space[ _+-]?Grotesk|Plus[ _+-]?Jakarta[ _+-]?Sans|DM[ _+-]?Sans|Manrope|Satoshi|Outfit|Sora|Bricolage[ _+-]?Grotesque|Fraunces|Playfair[ _+-]?Display)\b(?!-)/,
    "a default face: fine if it was chosen for a reason; say the reason"],
  ["mono-label", "check", /\bfont-mono\b|font-family:[^;]*\b(?:monospace|JetBrains|Geist[ _-]?Mono|IBM[ _-]?Plex[ _-]?Mono|Fira[ _-]?Code|SF[ _-]?Mono|ui-monospace)\b/i,
    "monospace for labels, numbers or captions: use the text face with tabular figures"],
  ["tight-tracking", "check", /letter-spacing:\s*-0?\.0[3-9]\d*em|letter-spacing:\s*-0?\.[1-9]|\btracking-tighter\b|\btracking-\[-0?\.0[3-9]/i,
    "heavy negative tracking on everything: keep it to large display sizes, if at all"],
  ["italic-accent", "check", /<h[1-2][^>]*>[^<]*<(?:em|i)\b|<h[1-2][^>]*>[^<]*<span[^>]*\bitalic\b/i,
    "one italic word in the headline for emphasis: let the sentence carry it"],
  ["heading-full-stop", "tell", /<h[1-6][^>]*>[^<]{3,}[a-z0-9)]\.\s*<\/h[1-6]>/i,
    "no full stop at the end of a heading"],

  // Colour
  ["ai-purple", "tell", /#(?:6366f1|4f46e5|4338ca|818cf8|8b5cf6|7c3aed|6d28d9|a855f7|9333ea|a78bfa|c084fc)\b|\b(?:bg|text|from|via|to|border|ring|fill|stroke)-(?:indigo|violet|purple)-\d{2,3}\b/i,
    "Tailwind's indigo and violet: the colour of every generated site. Take colour from the brand"],
  ["gradient-wash", "check", /\bbg-gradient-to-\w+\b|\bbg-linear-to-\w+\b|(?:background|background-image):[^;]*linear-gradient\(/i,
    "a gradient behind a section or button: flat colour unless the brand has one"],
  ["radial-glow", "check", /radial-gradient\(/i,
    "a radial glow or spotlight: cut it unless it shows something"],
  ["glow-shadow", "tell", /box-shadow:\s*0(?:px)?\s+0(?:px)?\s+\d{2,}px|\bshadow-\[0_0_\d|\bdrop-shadow-\[0_0_|text-shadow:\s*0(?:px)?\s+0(?:px)?\s+\d/i,
    "a coloured glow: use elevation from the system, or nothing"],
  ["neon-on-dark", "check", /#(?:00ff\w{2}|39ff14|0ff\b|00e5ff|22d3ee|a3e635)\b|\b(?:text|bg|border)-(?:cyan|lime|fuchsia)-[34]00\b/i,
    "neon accent on dark: pick from the brand"],

  // Surfaces and decoration
  ["glass", "tell", /backdrop-filter:\s*blur|\bbackdrop-blur(?:-\w+)?\b/i,
    "frosted glass: a solid surface, unless it sits over moving content that needs it"],
  ["blob", "tell", /\bblur-(?:2xl|3xl|\[\d{2,}px\])\b|filter:\s*blur\(\s*(?:[4-9]\d|\d{3,})px/i,
    "a blurred blob of colour: cut it"],
  ["grain", "check", /feTurbulence|(?:noise|grain)\.(?:png|svg|webp)/i,
    "grain or noise overlay: only if the brand is printed matter"],
  ["dot-grid", "check", /radial-gradient\(\s*(?:circle\s+at\s+)?1px\s+1px|\bbg-(?:grid|dot)(?:-\w+)?\b|background-size:\s*\d+px\s+\d+px[^;]*;?\s*$/i,
    "a dot or line grid behind the page: cut it"],
  ["dither-ascii", "check", /\bdither|\bascii\b|[█▓▒░]{3,}|[╔╗╚╝═║]{2,}/i,
    "dithering or ASCII art as decoration: the 2025 'technical' look"],
  ["side-stripe", "tell", /border-left:\s*[3-9]px\s+solid|\bborder-l-[2-8]\b|border-inline-start:\s*[3-9]px/i,
    "a coloured stripe down a card's side: use a heading, an icon or nothing"],
  ["squircle", "check", /\brounded-(?:2xl|3xl)\b|border-radius:\s*(?:2[4-9]|[3-9]\d)px|corner-shape:\s*squircle/i,
    "very round corners on everything: take the radius from the system, and vary it by size"],

  // Components
  ["pill-badge", "check", /\brounded-full\b[^"'`\n]{0,60}\b(?:px-[23]|py-(?:0\.5|1))\b[^"'`\n]{0,40}\btext-xs\b|\btext-xs\b[^"'`\n]{0,60}\brounded-full\b/,
    "a small pill: is it a real status? If it's a label above a heading, cut it"],
  ["icon-tile", "check", /\b(?:bg-\w+-(?:50|100)|bg-\w+-500\/(?:5|10|15|20)|bg-primary\/10)\b[^"'`\n]{0,80}\b(?:rounded-(?:md|lg|xl|full)|p-[23])\b/,
    "an icon in a tinted square: put the icon inline, or cut it"],
  ["sparkles", "tell", /\bSparkles?(?:Icon)?\b|lucide-sparkles|✨|🚀|⚡️?|🔥|💡|✅/,
    "the AI sparkle and its friends: a word, or a real icon for the real thing"],
  ["emoji", "tell", /<(?:h[1-6]|button|a|li|p|span|label)[^>]*>[^<]*\p{Extended_Pictographic}/u,
    "emoji in interface text: cut it"],
  ["link-arrow", "tell", /[→↗➔➜]\s*<\/(?:a|button)>|<(?:ArrowRight|ArrowUpRight|ChevronRight)\b[^>]*\/?>\s*<\/(?:a|Link|button|Button)>/,
    "an arrow tacked onto a link or button: the words are enough"],
  ["section-number", "check", />\s*(?:0[1-9]|\/\s*0[1-9])\s*</,
    "01, 02, 03 on things that aren't steps: cut the numbers"],
  ["middle-dot", "check", / · /,
    "a middle-dot string of metadata: write it as a sentence or separate lines"],
  ["most-popular", "check", /\bMost popular\b|\bRecommended\b|\bBest value\b/i,
    "a 'Most popular' badge: only if it's true and you can say how you know"],
  ["marquee", "check", /\banimate-(?:marquee|scroll|infinite-scroll)\b|<marquee\b|@keyframes\s+marquee/i,
    "a scrolling logo or testimonial strip: a still row, or nothing"],
  ["code-breadcrumb", "check", /(?:>|["'`])\s*(?:\/\/|~\/|\$ |>_|\[\s*[a-z][\w-]*\s*\]|<\/?[a-z]+\s*\/?>(?=\s*["'`]))\s*[a-z][\w -]{0,30}\s*(?:<|["'`])/i,
    "terminal prompts or code-style breadcrumbs as decoration: plain labels"],

  ["fake-window", "tell", /#(?:ff5f57|febc2e|28c840|ff5f56|ffbd2e|27c93f)\b/i,
    "fake traffic-light window dots: show the real thing, or a plain frame"],
  ["claude-palette", "check", /#(?:f4f1ea|faf9f5|f0eee6|d97757|cc785c)\b/i,
    "cream and terracotta, the newer generated look: take colour from the brand"],
  ["default-shadow", "check", /rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0?\.1\s*\)/,
    "the same soft grey shadow on everything: elevation from the system, or none"],

  // Words and proof (write-like-trev and ux-writing cover copy properly)
  ["placeholder-proof", "tell", /\b(?:Jane|John) Doe\b|\bSarah (?:Johnson|Chen)\b|\bAcme(?: Inc| Corp)?\b|\bTechCorp\b|\bLorem ipsum\b/i,
    "placeholder people or companies: real ones with permission, or leave the section out"],
  ["round-stat", "check", /\b\d{1,3}(?:,000|k|K)\+(?=\s|<|$)|\b99\.9+%|\b100% (?:satisfaction|secure|free)|\b5-star\b/,
    "a round number nobody measured: a real figure with its date, or nothing"],
  ["hype-words", "tell", /\b(?:Unlock|Supercharge|Elevate|Empower|Revolutioni[sz]e|Reimagine|Seamless(?:ly)?|Effortless(?:ly)?|cutting-edge|game-?changer|next-gen(?:eration)?|all-in-one)\b/,
    "a word that fits any product: say what this one does"],
  ["vague-action", "check", /<(?:a|button|Button|Link)\b[^>]*>\s*(?:Learn more|Get started|Submit|Click here|Read more)\s*<\//i,
    "a button or link that doesn't say where it goes: name the action or the place"],
  ["oops-error", "check", /\bOops\b|Something went wrong/i,
    "an error that doesn't say what happened: say what and what to do next"],

  // Motion
  ["hover-lift", "tell", /hover:-translate-y-|:hover[^{]*\{[^}]*translateY\(\s*-/i,
    "every card lifting on hover: change colour or border, or nothing"],
  ["fade-up", "check", /\bdata-aos\b|\banimate-(?:fade-?(?:in-)?up|slide-?up)\b|whileInView|initial=\{\{\s*opacity:\s*0,\s*y:/,
    "fade-up on scroll: show content when it's there; animate what changed"],
  ["bounce", "check", /\banimate-bounce\b|\btype:\s*["']spring["'][^}]*bounce:\s*0?\.[4-9]|cubic-bezier\([^)]*,\s*1\.[3-9]/i,
    "a bouncy spring: keep bounce for a reward, never for layout"],
  ["pulse", "check", /\banimate-(?:pulse|ping)\b/,
    "a pulsing dot or badge: only for something live, and stop it when it resolves"],
  ["transition-all", "check", /\btransition-all\b|transition:\s*all\b/,
    "transition on everything: name the property that actually changes"],
  ["cursor-glow", "check", /--mouse-[xy]|--cursor-[xy]|mousemove[^\n]{0,80}(?:glow|spotlight|gradient)/i,
    "a light that follows the cursor: save it for one special moment, or cut it"],
];

/** Things that are fine once and the tell when they're everywhere. [name, pattern, per-file threshold, hint] */
const COUNTS = [
  ["borders", /\bborder(?:-[trblxy])?\b(?!-(?:none|0|transparent))|border:\s*(?!none|0)\d/g, 30,
    "a border round everything: group with space and type, and box only what's a real container"],
  ["opacity-tints", /\b(?:bg|text|border)-[\w-]+\/(?:5|10|15|20|30|40|50|60|70|80)\b|rgba\([^)]*,\s*0?\.\d+\)/g, 25,
    "lots of opacity shades: use the palette's real steps"],
  ["rounded", /\brounded(?:-\w+)?\b|border-radius:/g, 40,
    "rounded corners on everything"],
  ["dividers", /<hr\b|\bdivide-[xy]\b|\bborder-[tb]\b|<Separator\b/g, 12,
    "dividers between everything: let space separate"],
  ["mono", /\bfont-mono\b|monospace/g, 6,
    "monospace in lots of places"],
];

// -------------------------------------------------------------------- checker

const OK_RE = /slop-ok/i;

/** Blank out comments, keeping line breaks, so a word in a comment isn't a finding. */
function stripComments(text, type) {
  const blank = (m) => m.replace(/[^\n]/g, " ");
  let t = text.replace(/<!--[\s\S]*?-->/g, blank).replace(/\/\*[\s\S]*?\*\//g, blank);
  if (type === "js") t = t.replace(/(^|[\s;{}(,])\/\/.*$/gm, (m, p) => p + blank(m.slice(p.length)));
  return t;
}

export function checkText(text, { allow = [], soft = false, type = "" } = {}) {
  const out = [];
  const allowed = (rule) => allow.includes(rule);
  const raw = text.split(/\r?\n/);
  const lines = stripComments(text, type).split(/\r?\n/);
  lines.forEach((line, i) => {
    if (!line.trim() || OK_RE.test(raw[i])) return;
    for (const [name, level, re, hint] of RULES) {
      if (soft && level !== "tell") continue;
      if (allowed(name)) continue;
      const m = line.match(re);
      if (m) out.push({ line: i + 1, col: (m.index ?? 0) + 1, rule: name, level, match: m[0].trim().slice(0, 60), hint });
    }
  });
  if (!soft) {
    for (const [name, re, max, hint] of COUNTS) {
      if (allowed(name)) continue;
      const n = lines.filter((l, i) => !OK_RE.test(raw[i])).join("\n").match(re)?.length ?? 0;
      if (n > max) out.push({ line: 0, col: 0, rule: name, level: "check", match: `${n} times`, hint });
    }
  }
  return out;
}

// ------------------------------------------------------------------------ CLI

const EXT = new Set([".mjs", ".html", ".htm", ".css", ".scss", ".less", ".jsx", ".tsx", ".js", ".ts", ".vue", ".svelte", ".astro", ".mdx"]);
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", "out", ".next", "vendor", "coverage", ".vercel"]);

function walk(path, files) {
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (SKIP_DIRS.has(name) || name.startsWith(".")) continue;
      walk(join(path, name), files);
    }
  } else if (EXT.has(extname(path).toLowerCase()) && !/\.min\.(?:js|css)$|\.test\.|\.spec\./.test(path)) files.push(path);
}

function main(argv) {
  const args = argv.slice(2);
  const opts = { json: false, soft: false, allow: [] };
  const paths = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--json") opts.json = true;
    else if (a === "--soft") opts.soft = true;
    else if (a === "--allow") opts.allow.push(...(args[++i] || "").split(",").filter(Boolean));
    else if (a === "-h" || a === "--help") { console.log(readFileSync(new URL(import.meta.url), "utf8").split("*/")[0]); return 0; }
    else if (a.startsWith("--")) { console.error(`Unknown option ${a}`); return 2; }
    else paths.push(a);
  }
  if (!paths.length) { console.error("Give it some files or a folder. --help for more."); return 2; }

  const results = [];
  for (const p of paths) {
    const files = [];
    try { walk(p, files); } catch { console.error(`Can't read ${p}`); return 2; }
    for (const f of files) results.push({ file: relative(process.cwd(), f) || f, findings: checkText(readFileSync(f, "utf8"), { ...opts, type: /\.(?:[jt]sx?|mjs)$/i.test(f) ? "js" : "" }) });
  }

  const total = results.reduce((t, r) => t + r.findings.length, 0);
  if (opts.json) console.log(JSON.stringify(results.filter((r) => r.findings.length), null, 2));
  else {
    for (const r of results) for (const f of r.findings)
      console.log(`${r.file}${f.line ? `:${f.line}:${f.col}` : ""}  ${f.level === "tell" ? "tell " : "check"}  ${f.rule}  "${f.match}"  ${f.hint}`);
    const tells = results.reduce((t, r) => t + r.findings.filter((f) => f.level === "tell").length, 0);
    console.log(total ? `\n${total} found (${tells} tells, ${total - tells} to check) in ${results.length} file${results.length === 1 ? "" : "s"}.`
      : `Nothing found in ${results.length} file${results.length === 1 ? "" : "s"}. Now look at it.`);
  }
  return total ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv);
