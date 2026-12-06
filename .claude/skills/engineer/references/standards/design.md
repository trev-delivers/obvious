# UX, IA and interaction

Trev designs. Your job is to build what he means, keep it consistent with the
system, and catch the things a designer would spot on a phone. These are the
rules for building. Judging a finished screen is `crit`'s job. When you have
to make a design call he hasn't made, make the plainest one that fits the
system, and list it under "What I decided for you".

## The design system

`keep-it-obvious` owns this: obvious's design rules as checks, which of them
the audit catches, the order to build from, and how an exception gets
recorded. Load it for anything a person sees in an app on obvious, and read
its `references/rules.md`. Don't fix other people's breaches as a side
effect; report them. Don't add new ones.

## UX

- Lead with the task. If the point of the page is a calculator, it's above
  the fold on a phone (time-dissonance hides it under a full-screen hero).
- One primary action per screen.
- Every main action works at every width. condiment-gallery hides "add" on
  phones.
- Anything that ends, deletes or overwrites something asks first, names the
  thing and the consequence, or offers undo.
- Errors stay until the person fixes them. No 3-second error messages.
- Don't block a safe action to stop an unsafe one. MorrisOS guests can't
  turn the speaker down during quiet hours.
- Labels match what the button does ("Make it your own" that copies a link
  is wrong).
- One name per thing across the app, the title and the README.

## IA

- Navigation stays the same between sections of one app (MorrisOS's tab bar
  on phones and sidebar on desktop).
- Every view has an address. Back does what people expect, including closing
  a sheet (ground-frames-register's routes are the model).
- Count the tabs on a phone. Trials and experiments go somewhere quieter.
- Deep links from signed-out visitors come back to the same place after
  sign-in.

## Interaction and motion

- Use the shared pieces before writing new ones: obvious's `ob-*` components
  and its registry (Sheet, Toasts, PlusMenu, motion).
- Motion is our own code. Don't copy or install transitions.dev snippets,
  and don't name things after them (no "Pro button"). Write it on the tokens
  and use the names other design systems use (Button, Badge, Tooltip).
- What moves, how far, how long and on which curve is `better-motion`'s
  call. Load it before adding or changing any animation.
- Feedback within 100ms of a tap. Pending states on buttons that wait.
- Games follow holy-pixels' handoff rules: 44px targets, one primary button,
  Escape is Back, ask before ending a run, cutscenes say how to skip.

## Words

Everything on screen goes through `words-on-screen` for what it says and
`write-like-trev` for how it sounds. Copy checks that can be
automated (no em dashes, length limits) belong in unit tests, as in
holy-pixels' `blurbs.test.ts`.

## Showing Trev

Screenshots at 390px and 1280px, light and dark where the app has both,
before and after. If a change is about motion, a short screen recording or a
sequence of frames. He judges with his eyes; give him something to look at.
