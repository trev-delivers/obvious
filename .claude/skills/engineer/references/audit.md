# Audits

An audit answers "is this up to scratch?" for a whole repo without Trev
having to read anything but the result. It reports. It doesn't change code
unless he says "fix it" afterwards.

This file is the conductor. It doesn't hold the review methods: each
discipline has a skill that does, and the audit runs them and puts their
findings into one ranked list. If he asked about one discipline only, run
that skill on its own and skip this file.

## Scope

- **One repo** by default: the one you're in, or the one he named.
- **The whole estate** when he says "everything": every repo in
  `references/repos.md` that isn't read only or excluded. Read-only repos
  can be audited for his information if he asks. Trev passes those findings
  on himself; don't act on them.
- **One discipline** if he names it ("check the accessibility on Music"):
  that's the discipline's own skill (section 2), with no audit around it.

## 1. Mechanical checks

Run these first. They're cheap and they're facts.

1. The repo's own checks, as listed in `references/repos.md` and its
   CLAUDE.md. Install dependencies if needed (`npm ci`). Don't run anything
   that deploys, pushes, writes to a live service or sends email. On
   ground-frames-register that means no `update.sh`, `apply.sh`,
   `deploy.sh` or `nightly.sh`; run `tools/verify.py` and the tests directly.
2. `node <obvious>/.claude/skills/engineer/scripts/scan.mjs <repo>`. A quick
   pattern pass over the whole repo (design rules, copy, risky code, missing
   safety nets). Hand each area's leads to its reviewer below; the
   reviewers' own scripts go deeper.
3. `node <obvious>/.claude/skills/engineer/scripts/connected.mjs <repo>`:
   is it still connected to obvious (ds/, the copied scripts and the skills
   current, the checks wired in), or keeping its own copies?
4. The browser smoke test from `shipping.md`, whether or not the repo has
   one: every page at 390px and 1280px, console errors, empty views,
   sideways scroll, screenshots of each.

The other mechanical passes belong to the reviewers, so they run once:
the design audit (`audit-ds.mjs`) to `keep-it-obvious`,
`site-scan.mjs` (which runs `npm audit --omit=dev` itself) and Supabase's
`get_advisors` to `is-it-safe`, `a11y-pass.mjs` to `works-for-everyone`,
`strings.mjs` and `check-copy.mjs` to the copy reviewer. For a Python repo
with no `npm audit`, run `pip-audit` here if it's installed.

## 2. Independent reviewers

Then send one reviewer per discipline, in parallel, each with a fresh
context, so no reviewer is marking its own homework. Each one loads the
skill that owns its discipline and follows that skill's method and report
shape. For a single repo:

| Reviewer | Runs | Covers |
|---|---|---|
| Security and legal | `is-it-safe` | Holes and legal risk in the code, the database rules and the live site |
| Accessibility | `works-for-everyone` | WCAG 2.2 AA on the main screens and tasks |
| Design | `crit`, then `keep-it-obvious`'s audit pass | Whether each main screen does its job; values and patterns that go around obvious |
| Copy | `words-on-screen`'s review, with `write-like-trev` for voice and the README | Every string a person sees |
| Code health | This skill: `standards/data.md`, `frontend.md` and `shipping.md` | Saved data and migrations, states, performance, the shipping baseline. No other skill reviews these |

Add a motion reviewer (`better-motion`'s audit) when the app animates
more than its buttons. Drop a row that can't apply (no live site and no
server means a short security pass; a game has no design system audit).

Give each reviewer: the repo path, the repo's page from `repos.md`, the
skill to load, the `scan.mjs` leads for its area, and these instructions:

> Read only: don't edit, commit, push, deploy or write to any live service.
> Find real problems a real person would hit. For each, give file:line, what
> happens to whom (in plain words), severity (critical, high, medium, low)
> and a one-line fix. Check every claim against the code or the running app.
> Skip style preferences and anything the repo's CLAUDE.md says is
> deliberate. Note what's done well that other repos should copy.

For the whole estate, run one reviewer per repo or pair of repos instead,
covering all disciplines, and keep the total under 10.

## 3. Verify

Reviewers overstate. Before anything reaches Trev, check each finding
yourself or with a second agent told to disprove it:

- Does the code actually do that? Read the lines.
- Can a real person hit it? Trace the path from a real screen or request.
- Is the severity right? Each skill rates in its own words, from its own
  source. Put them on one scale for the report:

  | Report | Security and legal | Accessibility | Design critique | Means |
  |---|---|---|---|---|
  | Critical | Critical | Blocker | Blocks | Data loss, someone getting in who shouldn't, the app down, or a core task impossible for some people |
  | High | High | Serious | Hurts | A main task broken or very hard for some people, or a real hole with a plausible path |
  | Medium | Medium | Moderate | Snags | People get through, with effort or risk |
  | Low | Low | Minor | Polish | Worth fixing when you're next there |

  Design system and copy findings are Medium at most unless they stop a
  task. Taste notes and "worth doing" lists stay out of the ranked list.
- Is it already listed in `repos.md`? Then it's a known issue; say whether
  it's still there.

Drop anything that doesn't survive. Say "unverified" on anything you
couldn't confirm but still think matters.

## 4. Report

Trev reads it. Follow `write-like-trev`. For one repo:

1. **A one-line verdict.** "Solid, 2 things to fix" or "Not safe to share
   yet: anyone with a Google account can get in."
2. **The list, worst first.** Each item: what happens, to whom, in plain
   words; how bad; whether he needs to look at a screen to judge it or can
   leave it to you; and a suggested fix. Group by severity. Leave out code.
3. **What's good**, briefly, so it doesn't get broken later.
4. **What wasn't checked** and why (a service wasn't connected, a test
   needs a password).

For the whole estate, add a short table first: repo, verdict, critical and
high counts, and the 1 thing to fix first.

Offer to publish the report as a page if it's long, and offer "fix them" as
the next step, worst first, one PR per repo.

Update `repos.md` with new open issues and remove fixed ones, in the same
change that fixes them or as part of the audit commit if Trev wants the
record kept.
