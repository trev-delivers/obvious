# Skills

Every Claude skill I use, in one list. To give an agent all of them, point it here:
`https://github.com/trev-delivers/obvious/blob/main/SKILLS.md`. Each skill is a folder with a
`SKILL.md` that says when to use it, and most have `references/` and `scripts/` beside it.

The docs site shows the shared ones at `/skills`.

## Shared

These live here in `.claude/skills/`, and this is the copy to change. `scripts/sync-skills.mjs`
copies them into an app's `.claude/skills/`, and the `engineer` skill tells an agent to run it
whenever it works in a repo, so the apps catch up on their own.

Each one has one job, and the rules for that job live in that skill and nowhere else. Where a
job stops, the skill names the one that picks it up.

| Skill | Its one job | Where it hands over |
|---|---|---|
| [`engineer`](.claude/skills/engineer/SKILL.md) | Building, testing and shipping in any of my repos, and reporting back to me. Start here | It doesn't review. For a whole-repo health check it runs the 3 reviews below and gives one list |
| [`build-from-figma`](.claude/skills/build-from-figma/SKILL.md) | Getting from a Figma frame to a screen: mapping its values to tokens, the widths and states it doesn't show, and comparing the build with the frame | Builds by `keep-it-obvious`'s ladder and audit |
| [`keep-it-obvious`](.claude/skills/keep-it-obvious/SKILL.md) | UI in an app on obvious stays made from obvious. Holds my design rules, the audit and its exceptions, and when something belongs in obvious itself | Whether the screen is any good: `crit`. Animation: `better-motion` |
| [`better-motion`](.claude/skills/better-motion/SKILL.md) | Any animation: designing it, auditing it, or fixing motion that feels busy, slow or cheap | Timing values come from obvious's tokens |
| [`write-like-trev`](.claude/skills/write-like-trev/SKILL.md) | How I sound, for anything that goes out under my name: READMEs, PRs, commits, posts, case studies, and the tone of the words in my apps | What an interface string has to say: `words-on-screen` |
| [`words-on-screen`](.claude/skills/words-on-screen/SKILL.md) | What a button, error, empty state or alt text has to say, and a review of every string in an app | How it sounds: the product's voice guide, which in my apps is `write-like-trev` |
| [`crit`](.claude/skills/crit/SKILL.md) | A review: does this screen or flow do its job for the person it's for | Measuring contrast and targets: `works-for-everyone`. A motion audit: `better-motion`. Values off the system: `keep-it-obvious` |
| [`works-for-everyone`](.claude/skills/works-for-everyone/SKILL.md) | A review: a finished page or flow against WCAG 2.2 AA | Fixing: `engineer`, by its accessibility standard. Rewording a name or an error: `words-on-screen` |
| [`is-it-safe`](.claude/skills/is-it-safe/SKILL.md) | A review: security holes and legal risk in a repo and its live site, by something that didn't build it | Fixing: `engineer`, by its security standard |

The 3 reviews find what's wrong and don't fix it. `engineer`'s standards say how to build so
they come back clean.

### Old names

On 6 Dec 2026 I renamed 7 of these. The next `sync-skills.mjs` run removes the old folder from an
app (they're in its `RETIRED` list), but anything an app's own `CLAUDE.md` says about a skill by
its old name needs changing by hand.

| Was | Now |
|---|---|
| `figma-to-code` | `build-from-figma` |
| `design-system-guardian` | `keep-it-obvious` |
| `motion-hierarchy` | `better-motion` |
| `ux-writing` | `words-on-screen` |
| `design-critique` | `crit` |
| `a11y-review` | `works-for-everyone` |
| `site-review` | `is-it-safe` |

## In one app only

These only make sense in their own project, so they stay there and don't sync.

| Skill | Repo | What it's for |
|---|---|---|
| `shopping-basket-builder` | MorrisOS | The weekly supermarket shop for our house, stopping before payment |
| `household-inventory-check` | MorrisOS | What's already in the cupboards, so it isn't bought again |
| `write-like-brookwood-news` | brookwood-village | The village newsletter's voice, for every word on that site |
| `the-update` | ground-frames-register | Bringing Geoff's saved changes into the workbook, checking them and putting them live |
| `chase-a-date` | ground-frames-register | Finding closing dates still given as DTBC, as quoted leads in the Research tab, never in the workbook |

`transitions-dev` and `transitions-polish` in MorrisOS are from transitions.dev, not mine. They
stay in that app.

## Repos that take none

eye-for-type is public, so it takes ds/ but none of the skills. A file at
`.claude/no-shared-skills` says so: the sync does nothing there and the checks
don't ask for the skills.

## Adding or changing one

- A skill every app could use goes here in `.claude/skills/`, gets added to `SKILLS` in
  `scripts/sync-skills.mjs` and to the skills page in `web/pages.mjs`, and gets a line in the
  table above.
- A skill for one project goes in that repo's `.claude/skills/` and gets a line in the second
  table.
- Change a shared skill here, never in an app's copy. The next sync overwrites the copy.
- Before adding a rule to a skill, check the table above for who owns that job. If another skill
  owns it, put the rule there and point to it.
- To rename or drop a shared skill, take it out of `SKILLS` and add the old name to `RETIRED` in
  `scripts/sync-skills.mjs`, so apps lose the old folder on their next sync.
