# obvious's design rules, as checks

The rules are Trev's. They're written out in obvious's `CLAUDE.md` under
"Design rules for every app that uses this", and that file wins if this one
ever disagrees with it. An app gets `ds/` from obvious and doesn't get its
`CLAUDE.md`, so this is the copy that travels with the skills. The other
skills point here and don't repeat the list.

## The checks

1. Colours, radius, durations and easing come from `--ds-*` tokens.
2. Spacing and type come from the scale and the type roles
   (`--ds-type-h1-*` and so on). Size, leading and tracking travel together.
3. The theme's pair of faces only: `--ds-font-display` for headings,
   `--ds-font-sans` for everything else. Load no other fonts.
4. No monospace anywhere, including labels, numbers, dates and captions.
   Figures use `font-variant-numeric: tabular-nums` in the text face.
5. No eyebrows: no small label above a heading, nothing uppercase with
   letter-spacing. Labels are sentence case, `label` type role, no tracking.
   Positive tracking tokens (`--ds-tracking-wide`, `-wider`) are for real
   acronyms in capitals and nothing else.
6. None of the generated-site furniture: gradient text or washes, pill
   badges above headings, glows and blobs, a coloured stripe down a card,
   01/02/03 on things that aren't steps, hover lift on every card, fade-up on
   every section, emoji or icons in coloured squares, arrows on links,
   middle-dot metadata strings.
7. Controls are at least `--ds-control-tap-min` (44px) to tap.
8. Exceptions are written in `.ds-audit.json` with the measured reason
   (brookwood-hunt's contrast note is the model). An ignore without a reason
   isn't an exception. `audit.md` has the format.

Rules 5 and 6 are partly about words (sentence case labels, no arrows on
links, no middle-dot strings), so `words-on-screen` and `write-like-trev`
follow them too.

## What catches each one

| Check | `audit-ds.mjs` | `scan.mjs` (engineer skill) | By eye |
|---|---|---|---|
| 1. Tokens for colour, radius, timing | Yes | | |
| 2. Spacing, line height, weight | No: these literals get past it | | Yes |
| 3. The theme's 2 faces | Yes | | |
| 4. No monospace | Yes | Yes | |
| 5. No eyebrows | Yes | Yes | Labels above headings in sentence case |
| 6. Furniture | Gradient text only | Arrows on links, hover lift, middle dots | The rest |
| 7. 44px targets | No | | Yes, or `works-for-everyone`'s measured pass |

An app's own copy of `audit-ds.mjs` can fall behind obvious's, so run
obvious's on the app. `scan.mjs` is at
`<obvious>/.claude/skills/engineer/scripts/scan.mjs <app>`; its hits are
leads to check. Neither replaces looking at the screen. A clean audit isn't
proof.

## Known breaks

Several apps break these today, including the system itself: it ships
`ob-gradient-text`, the gold Trev asked for, recorded as an exception in
obvious's own `.ds-audit.json`. Don't fix other people's breaches as a side
effect; report them. Don't add new ones.

Brookwood (parchment) is outside the family on purpose: it takes the
primitives and none of the shared components. It's read only anyway.

## Effects

The `effects` registry item (the tilt, the hologram, the seal, the glow)
bends 2 of the rules on purpose: it glows, and the hologram's colour shifts
across its lines. It's for 1 or 2 special moments on a screen and never for
everyday screens. Gradient text, tracked capitals and monospace are still
out inside an effect. `better-motion` says how an effect sits in a screen's
motion.
