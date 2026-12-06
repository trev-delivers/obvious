---
name: better-motion
description: Trev Morris's Better Motion guide, and the one place the rules for animation live. Treats motion as the loudest layer of the visual hierarchy, so every animation is a decision about what gets looked at first. Use whenever someone adds, choreographs or tunes animation or transitions (entrances, page, sheet and modal transitions, list staggers, press feedback, loading, chart and number animation, celebration moments) in React and Framer Motion, CSS, SwiftUI, Figma, ProtoPie or Origami, asks for a motion audit, or says the motion feels busy, sluggish, cheap, janky or annoying. Gives each moment one hero that plays once a visit, sets what may move, how far, how long and on which curve, and checks nothing moves for someone who's asked for less motion. Grounded in Susan Weinschenk's psychology of attention and V. Head's practice of purposeful motion. Layout, type and colour hierarchy on a still screen is crit's job.
---

# Better motion

People can't ignore movement. The eye's periphery exists to notice it, so whatever moves
first and most is what gets looked at, ahead of size, weight, colour and contrast. That
makes every animation a hierarchy decision: use it to guide the eye, deciding what to look
at, in what order, and what to leave alone. It must agree with the static hierarchy.
Time is a design dimension: motion decides the order in which people take a screen in.

Done well, motion is to an interface what body language is to a conversation. It adds
expression and clarity that layout alone can't, and it can make a product easier to use.
Done carelessly, it does the opposite.

The sources behind this guide:

- **Susan Weinschenk** (*100 Things Every Designer Needs to Know About People*): peripheral
  vision takes in the gist of a scene, and movement is among the stimuli people notice
  without choosing to. From her attention research:
  - motion orients people before anything is read;
  - competing motion splits attention;
  - anticipating a reward drives seeking;
  - a cue to act lands best right after the motivation is understood.
- **V. Head** (*Designing Interface Animation*): good animation has a purpose and a style.
  Its jobs are feedback, orientation, directing attention, showing causality and expressing
  personality. Treat motion as a system and design it in from the start.
- **Nielsen Norman Group** (Harley, *Animation for Attention and Comprehension*): a change of
  position grabs attention faster than a fade, self-propelled motion pulls hardest, repetition
  annoys, and feedback should start within 0.1s. Also Laubheimer, *Executing UX Animations:
  Duration and Motion Characteristics*: about 100ms for simple feedback, 200 to 300ms for bigger
  changes, 400ms only for large moves, entrances slightly longer than exits.

What it comes down to:

- one hero moment; everything else fades;
- things that explain each other move together;
- only what changed moves;
- play it once.

## The four jobs of motion

Each job is a sequence, because motion always unfolds in order.

| Job | Sequence | For example |
|---|---|---|
| Give attention an order | Introduction → useful value → next action → supporting context | Opening an app: the greeting, the headline number, the button, then the rest of the page arrive in turn. On a screen built around one card, only that card moves; the rest fade |
| Connect information to its meaning | Evidence → interpretation → next move | An explanation slides out from under the card it explains; a sent message flies up from the field that sent it |
| Make a change legible | Prior state → visible change → settled state | A balance updates: only the changed digits roll, and the chart revises its reading in place |
| Keep your place while moving | Current context → destination → return | A card grows into its page; a panel slides over a page that recedes; a sheet rises from the edge it lives behind |

If a motion does none of these four jobs (or expresses personality on purpose), it's noise.

## The motion ladder

Every moving thing gets a level. The level sets what may move, how far, how long and how many.

| Level | Use it for | What moves | Timing | How many |
|---|---|---|---|---|
| **L0 Still** | Content being read; anything already seen; data on a return visit; the navigation, unless someone is using it or it's moving out of the way of a scroll | Nothing | None | The default |
| **L1 Whisper** | Swaps in place; supporting content arriving; anything at the edges | Opacity, colour | A slow cross-fade (about 500ms) for a swap, of only the words that changed (never out to nothing, then in); 200–500ms for a quiet arrival; linear | As many as needed |
| **L2 Support** | The content around the hero arriving; a drawer opening from its card; a tile selected | Arrivals: opacity only, in place. Only content tied to a moving source (a drawer from its card) slides a short way (24px or less) | Arrivals: a slow linear fade that ends just before the hero lands (about 500ms); tied moves 200–400ms, ease-out | As many as needed; never moving all at once |
| **L3 Structure** | Pushes, sheets, modals, tab changes | Large translate; the page behind recedes | About 300ms in (ease-out), 200ms out (ease-in) | One per transition |
| **L4 Hero** | The moment the screen exists for: a number landing, a ring filling, a card becoming a page | Roll, fill, morph, drop and grow | 400ms and up, rarely past 2s | **One per moment, played once** |

How loud each kind of motion is, from quietest to loudest:

1. **A slow fade.** Abrupt onsets capture attention in a way that gradual changes don't
   (Yantis & Jonides, 1984). The slower the fade, the quieter.
2. **A colour change.** Colour or brightness changes alone don't capture attention the way a new
   object does (Jonides & Yantis, 1988).
3. **Rising or sliding into place.** Any change of position beats a fade (Harley, NN/g). Rising
   reads calm, as arriving or settling, which is why sheets and secondary menus rise.
4. **Falling into place.** Falling grabs attention faster than rising:
   - a falling object was something to dodge or to catch;
   - the brain models gravity to time the catch (McIntyre et al., 2001);
   - falling things accelerate, which reads as a sudden change.

   Use a drop for what should interrupt: an alert, or the one hero. About 20px is plenty.
5. **Looming,** growing fast as if approaching. It's the urgency signal:
   - looming captures attention, and receding doesn't (Franconeri & Simons, 2003);
   - a collision course captures more than a near miss, most of all at the edge of vision
     (Lin, Franconeri & Enns, 2008);
   - mice flee an expanding shadow overhead with no learning (Yilmaz & Meister, 2013).

   Use the smallest loom that works: grow from 0.94–0.95, never from 0.
6. **A loop.** It re-captures attention on every cycle and turns into an annoyance.

**Pick the weakest kind that does the job.** If the hero drops in over 400ms, the cards around it
only fade, over 500ms, so they never compete with it.

## Eleven guidelines

Each guideline comes with a test to run on a recording or a live build.

**Hierarchy**

1. **One hero moment; everything else fades.** Give each screen or moment one L4, and keep the
   rest at L0–L2. *Test:* count what travels, rolls, draws or celebrates. There should be one.
2. **What moves first, most and last gets looked at.** Motion must agree with the static
   hierarchy. The first thing to move catches the eye, and the last thing to move holds it,
   especially a quick last move. So the most important element leads or moves most, and it's the
   last to settle; secondary content that animates in after the number lands pulls the eye away.
   Mind who's looking: if the number may be bad news for a lot of people, end on what's improving,
   not on the verdict.
   *Test:* watch for the last thing that moves. Is it the thing that matters most?
3. **Keep the periphery calm.** Nothing loops, pulses or shimmers at the edges while people read.
   Loops are for live status, such as loading, and they stop when it resolves. Behind an open
   sheet everything holds still, and competing calls to action fade out. The tab bar stays put:
   it moves only while someone is using it, or to get out of the way of a scroll. *Test:* read the main
   message aloud. Did anything at the edges pull you away?

**Meaning**

4. **Every motion has a job, and missing motion is a bug too.** Motion with no job is noise.
   But when something changes and nothing shows it, people lose their place. *Test:* name the
   job in one word. If you can't, cut the motion; if a change went unshown, add some.
5. **Things that explain each other move together.** A drawer opens from the card it explains,
   and a sent message travels from the field that sent it. Don't show an explanation in a
   disconnected modal. *Test:* cover the source. Can you still tell what the new content belongs to?
6. **Make a change legible: animate only what changed.** Data is already there at rest. Roll only
   the digits that changed, from the last value and never from zero, and cross-fade the small
   change lines. Revise a chart's reading in place instead of adding a point, which would re-space
   the whole line. Never redraw a line from the left. *Test:* only what's different after the
   animation should have moved.
7. **Play it once a visit.** A hero is for the first time someone sees it in a visit:
   - opening the app plays it;
   - switching tabs and coming back, or swiping a carousel, doesn't;
   - reopening the app later can play it again.

   Repeated, a hero or a cue habituates and nags. *Test:* switch tabs and come back. Does
   anything make you wait?

**Place**

8. **Direction is meaning.** A destination arrives from where it lives, and back reverses the
   trip. A push comes in from the right while the page underneath recedes; a modal rises from the
   bottom; next month comes from the right and last month from the left. In a conversation, content
   appends below and nothing above the reader rearranges. *Test:* could someone sketch where each
   screen sits?

**Feel**

9. **Ease by intent, time by distance.**
   - Entering eases out, leaving eases in, and changing in place eases in and out. Opacity alone
     is linear.
   - Short moves are quick and long moves take longer. Exits are faster than entrances.
   - A leaving element shouldn't end at full speed. A bare ease-in looks cut off and pulls the
     eye at its fastest moment. Fade it out (200ms, linear) before its slide (300ms, ease-in)
     speeds up, and let it travel about half as far as it came in. It's the least important
     thing on screen.
   - Bounce is for rewards (a payout landing, a goal reached), never for structure or
     navigation. A good reward spring overshoots about 7% over 400ms, growing from 0.4, with a
     200ms fade. Let the bounce land on the payoff itself, like a ring that fills and then turns
     into a check. Use a bounceless spring for layout.
   - If a motion runs as a page opens, start it already moving.

   *Test:* does anything speed up into its resting place, or crawl over a short move?
10. **Respond at once and never block.** Press feedback starts in under 100ms (scale 0.97). It
    never waits out another animation's delay or stagger, and every animation can be interrupted.
    *Test:* tap quickly, over and over. Does the UI keep up?
11. **One system.** The same pattern moves the same way everywhere, from shared tokens and not
    tuned per screen. Take motion's character from the product's voice and tone. *Test:* do any
    two sheets, pushes or dismissals move differently?

And for everyone: **nothing moves for someone who's asked for less motion.** Under
`prefers-reduced-motion: reduce` the screen is simply there, at rest. A cross-fade is the most
that's left, and only where a change would otherwise go unseen.

## Choreography

The order of motion is hierarchy over time. A reference entrance for a screen built around one
card, so the eye lands on the card first and its button second:

1. **Approach** (0–400ms). Only the hero moves: it drops 20px and grows from 0.95. Something
   falling raises alertness more than something rising. Supporting cards only fade in, over 500ms.
2. **Anticipation** (to about 1.2s). The value resolves, and nothing else moves meanwhile.
3. **Closure.** The rest of the value appears (the "/200" after the number) once it has landed.
4. **Cue.** One sheen and a slight swell cross the call to action, overlapping the landing.
   It plays once.

Moves that recur:

- **Overlap, don't chain.** Start the next beat before the last one settles. The cue starts as the
  number lands; an explanation opens a beat before the gauge it explains finishes filling.
- **Run it all on one clock.** Drive a multi-part transition from one progress value, with a band
  of it for each part. A card-to-page morph is one clock, about 500ms, ease-in-out.
- **Start already moving.** When motion runs as a page appears, it has speed on frame one.
- **Ride the same curve.** Two things moving together share one curve, so they read as one motion.
- **Keep one movement whole.** Overlap the next part so an edge never stops and starts.
- **Hand momentum to a spring.** A fast arrival shouldn't stop dead.
- **Keep staggers short and capped.** Use a cadence of about 50ms and stagger only the first five
  or six items. Outside the hero moment, the screen should settle within about half a second.

### Worked example: a countdown ring

A ring that answers "how long until the next one". Morris OS has one; its app's `CLAUDE.md` says where.

- **The one thing:** how long until the next one. So the ring is the hero (L4).
- **Hero:** the arc of days gone fills from day 1, already moving on frame one, easing out over
  about 900ms. Today's dot lands last, growing from 0.94, overlapping the end of the fill rather
  than waiting for it, so the eye ends on today. Bounceless: it's structure, not a reward.
- **Support (L2):** everything else fades in place together, linear, with no travel, finished
  just before the dot lands. The charts sit at rest.
- **Once a visit (L0 on return):** coming back from another page, it's all just there.
- **Small changes (L1):** a selected chip changes colour quickly and linearly; a saved row
  warms and cools back once. A new month slides 16px from where it lives: next from the right,
  last from the left.
- **Less motion:** it all sits inside `prefers-reduced-motion: no-preference`.
- **Values:** every duration and curve is a token.

## How to work

### Designing new motion

1. **Name the one thing this moment is for** (from the static hierarchy) and **which of the four
   jobs** the motion does.
2. **List every change:** what enters, exits, changes state or changes layout.
3. **Give each change a job**, and drop any change that has none.
4. **Assign a ladder level** and enforce the budget: one L4, and the periphery at L0–L1.
5. **Pick values from the project's tokens.** Choose the property, then the duration, then the
   easing. Prefer a pattern token (drawer, modal, alert, text enter, dismiss) to a raw group, and a
   raw group to primitives. Give any raw value a comment saying no token fits and why.
6. **Choreograph:** order by hierarchy, overlap, use one clock for multi-part transitions, and cap
   the stagger.
7. **Verify** at full speed and frame by frame (record and scrub). Check the device size, a return
   visit, an interruption (a tap mid-transition) and reduced motion.

### Reviewing motion

Reply with:

```
Motion audit: <screen or flow>

The one thing this moment is for: <…>  ·  Job: <order / meaning / change / place>

| # | Element | Trigger | Job | Level now | Should be | Property · timing · easing | Verdict |
|---|---------|---------|-----|-----------|-----------|----------------------------|---------|

Budget: heroes <n> (target 1) · periphery loops <n> (target 0) · settles in <ms> (target ≈ 500 outside the hero) ·
replays on revisit <yes/no> · reduced motion respected <yes/no>

Top fixes (most impact first), each with the change in code or as values.
```

Each verdict is one of: keep, quieten (demote a level), cut, promote, fix timing, fix direction,
or connect (move it with its source).

### Fixing how motion feels

| Feels | Likely cause | Fix |
|---|---|---|
| Busy | Several L2+ moves at once; more than one hero; supporting content that travels | Supporting content only fades; keep one hero |
| Sluggish | Small moves over 300ms; chained steps; long staggers; ease-in on entrances | Shorten, overlap, cap the stagger, ease out |
| Cheap or bouncy | Overshoot on structural moves; scaling up from 0 | Bounceless springs for layout; start the scale at 0.94 or more; keep bounce for rewards |
| Disconnected | An explanation in a separate modal; a detail with no link to its source | Open it from its source; use a container transform |
| Disorienting | Direction doesn't match the navigation; content above the reader moves | Restore the spatial model; append below |
| Janky or blinking | Animating layout properties; the GPU layer dropping when a motion ends | Animate transform and opacity; keep the layer (`will-change`) through the entrance only, and take it off after |
| Glitchy on iPhone | Many layers with 3D transforms, blur filters or permanent `will-change` inside a rounded scroller | Fewer layers; no blur; `will-change` only while moving; check on a real iPhone, not just Chromium |
| Annoying | Replays on every visit; loops at the edges | Play it once; stop the loops; still on revisit |
| Cheap or slow numbers | The number's text counts up, or rolls up from zero | Roll digit columns (about 800ms, 60ms apart, easing out) from the last value, never from zero, so only the changed digits move |

## Prototype craft

- **Compare, don't guess.** To weigh two treatments, put them behind a control on the same screen.
  Delete the loser once you've picked.
- **Record and scrub.** Motion is judged frame by frame, especially the first 300ms.
- **Try the edge cases:** an interruption, a return visit, slow data, failed data and reduced
  motion. People feel motion more than they read it, so prototype the version you'd ship.
- **Match the reference recording.** Motion values exported from design tools often don't port
  literally.

## Where this guide stops

Every other skill sends motion here, so the rules above aren't repeated anywhere else. What the
others keep:

- `keep-it-obvious`: the timing and easing come from obvious's tokens, and the audit flags a
  literal duration or curve.
- The engineer skill: motion is our own code, written on the tokens and never taken from
  transitions.dev.
- `works-for-everyone`: the WCAG checks on motion (pause, stop, hide; no flashing) and whether
  reduced motion is honoured on the page under review.
- `crit`: whether the motion helped or got in the way of the task, judged from the screen.
- `build-from-figma`: reading a prototype's transitions out of a frame.

This skill used to be called `motion-hierarchy`.

## In a project

Use the project's own motion tokens and components, at the highest level that fits, and follow its
`CLAUDE.md`, which says where its entrance classes, effects and motion tests are. Where a project
has no tokens, the values in this guide are a sensible scale to start one.

Apps on obvious take timing and easing from its tokens (`/tokens/motion` on the docs site):

- Durations: `--ds-duration-instant` 100ms, `--ds-duration-fast` 150ms, `--ds-duration-base` 250ms,
  `--ds-duration-slow` 400ms, `--ds-duration-slower` 700ms, `--ds-duration-slowest` 900ms.
- Curves: `--ds-ease-out` for entrances, `--ds-ease-in` for exits, `--ds-ease-in-out` for changes in
  place, linear for opacity and colour, `--ds-ease-spring` for rewards only.
- `base.css` zeroes delay as well as duration under reduced motion, so a staggered entrance never
  leaves an empty screen.
- obvious's effects (the tilt, the hologram, the seal) are for 1 or 2 special moments a screen,
  count as the hero, and sit still in their finished state under reduced motion.
- On iPhone, keep layers few: no blur filters, and `will-change` only while something moves.
