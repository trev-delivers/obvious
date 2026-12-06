# The repos

One page per repo: what it is, how it ships, what checks it has, where the
danger is, and what's still open. The first review was on 17 Oct 2026 and
most of what it found was fixed the same night. Fix an issue and remove it
from here in the same change. Line numbers drift; search
for the code if a line doesn't match.

This file is in obvious, which is public on GitHub as of 9 Nov 2026, and it
syncs into every app. So it names no people, no project ids or addresses,
and no open security gaps. Keep those in the app's own private notes or tell
Trev directly; here, only say what kind of check a repo needs.

All repos are `trev-delivers/<name>` on GitHub and deploy on Vercel from
`main` unless noted.

CI is manual everywhere. Since 22 Oct 2026 every workflow runs only when
started by hand from the repo's Actions tab ("Run workflow"), to save
Actions minutes. Nothing runs on a pull request, a push or a schedule, so
"CI" under Ships below means `npm run check` run locally before merging, with
the workflow triggered by hand when a clean runner matters. Dependabot still
opens its pull requests.

## Read only

| Repo | Why | What's worth copying |
|---|---|---|
| `opendoorperformance` | A client's business site. The owner isn't technical and publishing goes through Trev. | Lint, tsc and build gate. Honeypot and length limits on the enquiry form. Saves to the database before sending email. The handover doc for a non-technical owner. |
| `brookwood-village` | Village community site with its own voice (`write-like-brookwood-news`). | `docs/security.md` in plain English. Strict headers. Form handler checks origin, strips CRLF, checks file types by content. Contrast ratios next to the tokens. |

Never branch, commit, push, migrate or deploy in these.

`cleo-2-5-prototype` is excluded. Don't open it.

## obvious

The design system. Tokens in `src/`, generated into `dist/` (CSS, Tailwind
bridge, shadcn bridge, JS), a shadcn registry in `registry/`, the docs site
in `web/`, and the scripts apps copy in: `audit-ds.mjs`, `sync-ds.mjs` and
`sync-skills.mjs`.

- **Visibility.** The apps were set up as if obvious were private: those
  that copy it into `ds/` fetch it in CI (when the workflow is run) with the
  `OBVIOUS_TOKEN` secret, and MorrisOS installs a packed copy from its
  `vendor/`. On 9 Nov 2026 GitHub showed the repo as public. Whether it
  stays public is Trev's call; until he decides, write nothing here that a
  stranger shouldn't read.
- **Ships:** merge to `main`. Apps take it by a packed tarball in `vendor/`
  (MorrisOS), by `sync-ds.mjs` into `ds/` (the rest), or by
  `npx shadcn add @obvious/<name>`. Skills reach apps through
  `sync-skills.mjs`.
- **Checks:** `npm run check` builds `dist/` (fails on a missing theme key or
  a contrast pair getting worse), the registry and docs site, runs the tests
  in `test/`, audits obvious itself, and fails if `dist/` or `docs/` isn't
  committed. If you change a theme colour, rebuild and commit `docs/` too.
- **Danger zones:** theme keys; `primitives.json`; registry components (apps
  overwrite their copy on `add`); the copied scripts must stay single files.
- **Open issues:**
  1. 13 colour pairs fail contrast (`docs/contrast.md`). Trev chooses fixes.
  2. `ob-gradient-text` breaks the written no-gradient-text rule. Trev asked
     for the gold on 17 Oct 2026, so it's an excused exception.
  3. The audit doesn't check literal JS timings yet.
  4. No release tags. Proposed: semver, start at `v0.2.0`.
  5. `Sheet` has no focus trap or `aria-labelledby`, `PlusMenu` has no arrow
     keys or `aria-haspopup`, and `Toasts` clear an ok toast after 2.8s.
  6. Muted text on the Condimental, Routine and Parchment theme cards on the
     docs site fails 1.4.3 (already in `docs/contrast.md`).

## MorrisOS

The family's home app: Home, Stock, Shop, Meals, Admin, Music (Sonos) and a
guest page for friends who come to stay. Next 15, React 19, Supabase with RLS
and Google sign-in, Vercel.

- **Ships:** branch, PR to `main`, CI, Vercel.
- **Checks:** `npm run check`: typecheck, lint, vitest (including database
  tests on PGlite built from the migrations), the design audit, and
  Playwright against a fake Supabase (`tests/e2e/fake-supabase.mjs`).
- **Danger zones:** `household_members` and `is_household()`; every new table
  must be family-only unless the policy test allows it; the live database
  (write migrations as files, Trev applies); `sonos_read()` and the server
  key made from `SONOS_CLIENT_SECRET`; the shopping skills.
- **Migrations:** `20261017221257_baseline.sql` is the live schema; older
  files are in `supabase/history`. Before anyone runs `supabase db push`, the
  other live versions need `supabase migration repair --status reverted`.
- **Open issues:**
  1. Middle-dot strings in Stock and Shop.
  Security findings are in the app's own notes, not here.

## designedbytrev

Trev's portfolio. Static HTML, CSS and JS through Vite, with a few Vercel
functions in `api/` and a middleware that keeps a private page behind a
password. Type authority for the design system, theme `core`. Has
`write-portfolio`.

- **Ships:** PR to `main`, CI, Vercel. Build sha in the footer.
- **Checks:** `npm run check`: unit tests, build, CSP hash check, `ds:check`,
  `skills:check`, audit (budget in `package.json`), smoke test (no JS, broken
  script, splash skip). `connected.mjs` passes: it imports obvious's behaviours
  (including the confetti) from `ds/js/behaviours.js` and keeps no copies.
- **Danger zones:** the inline head script whose hash is in the CSP (run
  `npm run csp` after touching it); the GitHub HTML scrape; `cssMs` timers.
  Portfolio claims follow `write-portfolio`'s truth rules.
- **Open issues:**
  1. Gold gradient on "obvious" is a recorded exception. Trev's call.

## daily-routine

Ritual: morning and night skincare checklist. Vite,
React 19, Framer Motion, localStorage only, share links in the URL hash.
Theme `routine`, whose palette follows the clock.

Offline since 6 Dec 2026: Trev doesn't need it any more, so the Vercel
project is paused and the address gives a 503. The code stays on GitHub.
Anyone's saved routine is in their own phone's storage for that address,
so it's still there if the project is ever unpaused. Don't unpause it
without Trev asking.

- **Ships:** PR to `main`, CI, Vercel (paused, see above).
- **Checks:** `npm run check`: typecheck, lint, vitest, build, `ds:check`,
  `skills:check`, audit (`--max 52`), Playwright at 390 and 1280, morning
  and night.
- **Danger zones:** storage keys and shape (`rg.*.v8`); the share format;
  step IDs (default ones are fixed, `am-1` and so on); the 4am day boundary;
  the technique content.
- **Open issues:**
  1. Muted footer text is about 2.4:1.
  2. Step rows are a `role=checkbox` with a link and a button inside.
  3. The audit finds 52 values going round the system, mostly radii and px
     font sizes. The budget can only go down from there.

## condiment-gallery

Condimental: friends sign in with Google, add a condiment as a 3D bottle and
rate it. Next 16 (read `node_modules/next/dist/docs/` first), Prisma 7 on
Neon, next-auth 4, react-three-fiber. On the `condimental` theme. Not live
yet; work merges into `claude/condiment-gallery-setup-tspvdf`.

- **Checks:** `npm run check`: typecheck, lint, vitest, build, `ds:check`,
  `skills:check`, audit (`--max 0`), Playwright.
- **Danger zones:** the hand-written next-auth adapter; the sign-in
  allowlist; the shared WebGL renderer for gallery stills.
- **Open issues:**
  1. The header still shows a removed user as signed in until reload.
  Anything to set in Vercel before launch is in the repo's own notes.

## time-dissonance

How many hours daylight saving has taken from you. React and Vite. Theme
`dissonance`.

Offline since 6 Dec 2026: Trev didn't want it public, so the Vercel project
is paused and the address gives a 503. The code stays on GitHub, and
merging still builds, but nothing is served until the project is unpaused.
Don't unpause it without Trev asking.

- **Ships:** PR to `main`, CI, Vercel (paused, see above).
- **Checks:** `npm run check`: lint, vitest, `dst:check`, build, `ds:check`,
  `skills:check`, audit (`--max 7`), Playwright. Run it on the Node in
  `.nvmrc`: a newer Node has a newer tz database and the table test fails.
- **Danger zones:** `src/lib/dst-table.js` is generated from tzdb by
  `scripts/gen-dst.mjs`. When Node's tz database changes, run
  `npm run dst:generate` and bump `.nvmrc`.
- **Open issues:**
  1. The table is from tz 2025b. Newer Node ships 2026e, which changes
     Pacific Canada's clocks from 2027, so the table needs regenerating and
     `.nvmrc` bumping. Trev's call, because it changes answers on the page.
  2. `ds-proposals/` still says its pieces came from transitions.dev, and
     uses the old `t-` class names. It isn't imported by the app.

## eye-for-type

Learn and practise kerning and rag. Static ES modules, no app dependencies.
Theme `specimen`. Public, and staying that way, so it takes ds/ but none of
the skills (`.claude/no-shared-skills`). Never copy skills into it.

- **Ships:** PR to `main`, CI, Vercel (`scripts/build.sh`).
- **Checks:** `npm run check`: unit tests, `ds:check`, audit, build, 36
  browser tests, including runs with font hinting on as GitHub's runners do.
- **Danger zones:** saved scores; the rag editor is laid out at 20px and
  scaled to fit, so line breaks match on every screen (17 Oct 2026: CI's
  hinted fonts broke the rag differently at each width).
- **Open issues:** none known.

## brookwood-hunt

The Brookwood Christmas Hunt: an anagram trail round the village, used by
people outside the family. Theme `parchment`, takes obvious's primitives.
Open to changes like Trev's other sites since 6 Dec 2026 (it was read only
before).

- **Ships:** the village uses `brookwoodtrail.vercel.app`, which Vercel builds
  from the branch `ccr-0396877f-jirjly`, not `main`. A push to that branch is
  live at once, so only with Trev's yes, and after checking a preview. Since
  6 Dec 2026 `main` holds the same trail (last year's emoji-song site is
  gone) and builds `brookwood-hunt.vercel.app`. Moving the trail address onto
  `main` is a Vercel setting for Trev, after the trail ends on 12 Dec.
- **Checks:** today's trail has no `npm run check` (that came with last
  year's site): run `npx tsc --noEmit` and `npm run build`, then play it at
  390 and 1280 wide. What follows describes last year's site.
- **Checks:** `npm run check`: typecheck, build, `ds:check`, `skills:check`
  and the audit (`--max 103`; the current audit counts the print sheet's
  greys, which the old copy missed). There's no test suite yet, so also open
  the production build at 390 and 1280 wide and play a solve, a return
  visit and reduced motion.
- **Danger zones:** it's live for the village, so a broken page is public.
  There's no database: the posters are `data/posters.ts`, the songs only
  leave the server in reply to a right guess (`app/api/guess`), and each
  player's finds stay in their own browser (`brookwood_progress`). Motion
  follows better-motion; the intro drawing and the stamp are the 2 moments
  he chose to keep big.
- **Worth copying:** answers kept on the server, and the `.ds-audit.json`
  notes with measured reasons.

## ground-frames-register

A private research register, shown as a password-gated site. Python build,
one self-contained page, Vercel functions with private Blob storage, an
overnight job that applies the compiler's saved corrections. Read its
CLAUDE.md in full before doing anything.

- **Ships:** push to `main` once, then `deploy.sh` checks. The overnight job
  also pushes to `main` when it runs; check its workflow for whether it is
  still scheduled or now started by hand like the rest.
- **Checks:** the strongest in the estate. `verify.py` (cells, fills and
  fonts), `check_batch.py`, browser tests, API concurrency tests, a CI
  workflow that fails on SKIP and on a stale build.
- **Danger zones:** the compiler's data (never altered); `nightly.sh`;
  `apply_corrections.py` and `_apply.js` must stay identical; row maps and
  `carry_over.py`; 2 pushes within a minute.
- **Open issues:**
  1. "sheet row N" is in monospace.

## holy-pixels

Trev's second pixel-art game. TypeScript, Vite, Vitest, one canvas. Read
`docs/handoff.md` first.

- **Ships:** work branches with neutral names PR straight to `main`, CI,
  Vercel; then check the build line on the menu matches.
- **Checks:** `npm run check`: tsc, vitest, build, the production-safe check,
  `skills:check`, smoke test across menu, sandbox, launch, fight and flight
  at 3 sizes. One heavy process at a time. No ds/: it takes the skills only.
- **Danger zones:** surprises leaking in titles and branch names; storage
  keys with 2 naming schemes (leave them).
- **Open issues:**
  1. Pinch zoom needs one try on a real phone.
  2. No screenshot comparison against reference images.

## 4hm-the-game

Trev's first pixel-art brawler with minigames. Same stack as holy-pixels.

- **Ships:** PR to `main`, CI, Vercel. Build sha on the title screen.
- **Checks:** `npm run check`: tsc, `skills:check`, about 2,400 tests,
  build, smoke test. No ds/: it takes the skills only.
- **Danger zones:** achievement IDs (use the `RENAMED` map, never delete);
  save versions; surprises in branch names.
- **Switched off:** the Stitch button for embroidery files, since 6 Dec 2026.
  The code is all still there behind `STITCH` in `src/ui/flow.ts`.
- **Open issues:**
  1. No control remapping (plan: one `KEYMAP`, then a Keys setting).
  2. About 1.3 MB of WAVs still preload.
  3. Footsteps loop needs a listen on an iPhone.

## trev-delivers

Trev's GitHub profile README. `build.js` draws `card.svg` from GitHub stats
through a GitHub Action that commits to `main`.

- **Ships:** the Action, only when started by hand from the Actions tab
  (since 22 Oct 2026 it no longer runs daily or on push, so the card only
  updates when someone runs it).
- **Checks:** `npm run check` (tests against a saved response, `ds:check`,
  audit) run locally; the card job fails if its push fails.
- **Danger zones:** the bot commits straight to `main`.
- **Open issues:** none known.
