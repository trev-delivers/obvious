---
name: no-slop
description: Keeps anything you design or build from looking AI-made, while keeping it well designed. Use whenever you build or restyle a page, screen, component, dashboard, landing page, portfolio, deck, diagram, chart or image, for work or a personal project, and whenever asked to "de-slop", "make this look less AI", "less generic", "less like a template", "does this look AI-generated", or to review a design for AI tells. Covers type, colour, surfaces, layout, components, icons, imagery, motion, product UI, charts, diagrams, decks and the proof on a page, with a catalogue of tells and what to do instead, and a script that flags the mechanical ones in HTML, CSS, JSX, TSX, Vue, Svelte and Astro.
---

# No slop

People now recognise AI-made design on sight, and once they've spotted it they
trust the rest of the page less. The tells aren't bad ideas in themselves.
They're the defaults a model reaches for when nobody has decided anything:
Anthropic calls it distributional convergence, the safe choices that dominate
the training data coming back out on every page. One designer's line is that
slop is design with no author.

So the job here isn't banning a list of things. It's making a decision
wherever a default would otherwise fill the gap, and being able to say what
the decision was. Good principled design still applies: hierarchy, contrast,
spacing with rhythm, real content, every state. Most of the tells are what
you get when those are skipped.

The catalogue is in `references/tells.md`, with why each one reads as AI and
what to do instead. Sources, and how far to trust each, are in
`references/sources.md`.

## Other skills come first on their own ground

- Words: `write-like-trev` (voice, AI phrasing) and `ux-writing` (buttons,
  errors, empty states). This skill only covers copy where it's part of the
  look: hero lines, fake proof, labels.
- In an app that uses obvious: `design-system-guardian`. The theme's tokens
  and obvious's design rules win over anything here.
- Reviewing something already built: `design-critique` for the crit,
  `a11y-review` for accessibility. Use this skill's catalogue as one lens.

## Before you build

Decide these before writing any markup. If you can't answer one, ask.

1. **Who is it for and what's the one thing they come to do?** The layout
   follows that task. A list, an editor, a form or a single number are all
   better starting points than a hero and 3 cards.
2. **What's true about this product that isn't true of others?** Colour,
   type, imagery and wording come from that: the brand, the material, the
   place, the person. If the answer is "nothing yet", keep the design plain
   and quiet. Plain reads as unfinished at worst. Generated reads as fake.
3. **What real content is there?** Real names, real numbers, real screenshots,
   real photos. Build with them from the start. If something doesn't exist
   (testimonials, logos, stats), the section doesn't exist either.
4. **What's the one thing on each screen that matters most?** Give it the
   weight, and let the rest recede.

## While you build

The short version of the catalogue. Each is the default to avoid and what to
reach for instead.

**Type.** A face chosen for this product, used in 2 roles at most, with
hierarchy from size and weight. No italic accent word in headlines, no
gradient text, no tracked capitals or eyebrows above headings, no monospace
for labels or numbers (tabular figures in the text face), no full stops on
headings, sentence case. Tight negative tracking only on big display sizes.
Watch for the faces models keep converging on: Inter left at defaults, Space
Grotesk, Instrument Serif, and whatever is currently recommended as the
"distinctive" alternative, because that becomes the next default.

**Colour.** A palette taken from the brand: 1 main colour, 1 accent,
neutrals, each step a real palette step rather than a pile of opacity tints.
Avoid Tailwind indigo and violet, purple-to-blue gradients, neon on
near-black, and the newer cream, serif and terracotta look as well.
Contrast passes AA for every text pair, including muted text.

**Surfaces.** Flat surfaces by default. No glows, aurora blobs, glass on
everything, grain or dot grids for texture, radial light with nothing
lighting it, coloured stripes down card edges. Shadows from the system's
elevation, not one soft grey shadow on everything. Radius from the system,
smaller on small things.

**Layout.** Group with space: tight inside a group, bigger gaps between
groups, so the page has rhythm. Box only what's a real container, and never
cards inside cards. Not every section centred, not every row 3 equal cards,
not a bento unless one cell really matters more. Dividers only where space
can't do the job.

**Components.** Pills only for real status, tags or filters. No badge above
the hero. No icon in a tinted square on every feature. No emoji as icons, no
sparkles. Buttons and links say what they do ("Save changes", "See the
2024 work"), with no arrow tacked on. Numbers only on real steps. Metadata as
words or separate lines, not middle-dot strings. "Most popular" only if
it's true.

**Imagery.** Real screenshots of the real product, real photos of real
people and places. No fake browser chrome with traffic-light dots, no
invented dashboards presented as the product, no generated people, no
abstract gradient heroes. If you do use a generated image, fix the colour
cast (the yellow ChatGPT tint), check hands and any text in it, and never
present it as a photo of something real.

**Motion.** Motion shows what changed or where something went. Nothing
fades up on scroll by default, cards don't all lift on hover, nothing pulses
unless it's live, no marquees, no cursor-following light outside one special
moment. Under about 300ms for UI, no animation on keyboard actions, transform
and opacity only, interruptible, and a still finished state for reduced
motion.

**Product UI.** Lay each screen out by its task rather than making every
screen a dashboard. One focal number or action per screen. No row of 4
metric cards by default, no sparklines that say nothing, no donut in the
corner. Design every state: empty, loading, error, partial, success, long
content, no permission. Skeletons only when they match the real layout.
Modals only for things that need a decision now.

**Charts and diagrams.** Real data with units, axes that start at zero for
bars, time in order, labels in plain words, the brand's colours, no 3D, no
rainbow scale for ordered data. Diagrams small enough to read (about 10 nodes
before splitting), with only components that exist, and a legend if shapes
or colours mean anything.

**Decks and docs.** Slide titles as sentences that make the point. Images
only where they carry it. No lightbulb, handshake or gear icons, no "Key
takeaways" box, no bold label and colon on every bullet.

**Proof.** No placeholder people or companies (Jane Doe, Sarah Chen, Acme),
no round numbers nobody measured (10,000+, 99.9%), no "Trusted by" logo strip
without permission, no invented quotes. In the US, fake testimonials are
illegal under the FTC rule from October 2024, AI-written ones included.

## Before you hand it over

1. Run the script on what you changed:

   ```sh
   node .claude/skills/no-slop/scripts/check-slop.mjs src/ index.html
   node .claude/skills/no-slop/scripts/check-slop.mjs --soft src/   # strong tells only
   ```

   A "tell" is a strong sign: fix it or mark it `slop-ok` with the reason.
   A "check" is sometimes the right call: keep it only if you can say why it's
   there. Anything kept on purpose gets a `slop-ok: <reason>` comment on the
   line, or the project passes `--allow <rule>`. Copy is checked properly by
   `write-like-trev`'s `check-copy.mjs`.

2. Look at it. Screenshot at 390 and 1280, light and dark. The script can't
   see most of this:
   - **Swap test.** Put a competitor's logo on it. If nothing else needs to
     change, it isn't about this product yet.
   - **Remove test.** Take away each decorative thing in turn. If nothing is
     lost, leave it out.
   - **Squint test.** Blur your eyes. There should be 1 thing that stands
     out per screen and a clear order after it.
   - **Sameness test.** Do all the cards, gaps, radii and shadows look
     identical? Some should be bigger, tighter or plainer than others.
   - **States.** Empty, loading, error and a long name. Generated UI usually
     only has the demo state.
   - **Keyboard and contrast.** Real buttons and links, visible focus, AA
     text, 24px targets (44px on touch), reduced motion respected.

3. Say what you decided. When you report back, name the choices that weren't
   defaults and why (the colour came from X, the layout follows Y). If you
   can't, that's the part most likely to read as AI.

## Don't overcorrect

Avoiding one cliché tends to produce the next. Since 2025 the "anti-AI" look
has become its own default: cream background, a serif, a terracotta accent,
hairline rules and broadsheet columns, dithering and ASCII art. Don't swap
one set of defaults for another. Pick what fits the product.

The tells are also fine when they're right. A pill that's a real status is a
pill. A monospace face in a code editor is the point. Glass over a video
that keeps playing does a job. Inter is a good face for screens. Conventional
layouts are conventional because they work, and a pricing page that looks
like a pricing page converts. The test is whether someone chose it.

## In apps that use obvious

obvious's own design rules are stricter than this skill and already ban most
of the furniture above (see its CLAUDE.md, "Design rules for every app that
uses this"). Fonts, colours, radius, timing and easing come from the theme's
tokens, so the font and colour rules here are already decided: don't
override them. The `effects` items glow and shimmer on purpose, for 1 or 2
special moments a screen; mark them `slop-ok` and don't spread them further.
Where this skill and obvious disagree, obvious wins.
