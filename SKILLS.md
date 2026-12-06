# Skills

Every Claude skill I use, in one list. To give an agent all of them, point it here:
`https://github.com/trev-delivers/obvious/blob/main/SKILLS.md`. Each skill is a folder with a
`SKILL.md` that says when to use it, and most have `references/` and `scripts/` beside it.

The docs site shows the shared ones at `/skills`.

## Shared

These live here in `.claude/skills/`, and this is the copy to change. `scripts/sync-skills.mjs`
copies them into an app's `.claude/skills/`, and the `engineer` skill tells an agent to run it
whenever it works in a repo, so the apps catch up on their own.

| Skill | What it's for |
|---|---|
| [`engineer`](.claude/skills/engineer/SKILL.md) | Working as the senior engineer on any of my repos: checks, testing, security, data, front end, accessibility, design system, and how to report back to me. Start here |
| [`write-like-trev`](.claude/skills/write-like-trev/SKILL.md) | Any words that go out under my name: UI copy, READMEs, PRs, commits, case studies |
| [`ux-writing`](.claude/skills/ux-writing/SKILL.md) | Interface copy: buttons, errors, empty states, confirmations, accessible names, and a script that pulls every string out of an app |
| [`design-system-guardian`](.claude/skills/design-system-guardian/SKILL.md) | Building or reviewing UI in an app on obvious, and running the audit |
| [`figma-to-code`](.claude/skills/figma-to-code/SKILL.md) | Building a screen from a Figma frame with obvious's tokens and components |
| [`motion-hierarchy`](.claude/skills/motion-hierarchy/SKILL.md) | Any animation: designing it, auditing it, or fixing motion that feels busy, slow or cheap |
| [`a11y-review`](.claude/skills/a11y-review/SKILL.md) | Checking a page or flow against WCAG 2.2 AA |
| [`design-critique`](.claude/skills/design-critique/SKILL.md) | A crit of a screen, flow or prototype |
| [`site-review`](.claude/skills/site-review/SKILL.md) | A security and legal review of a repo and its live site |

## In one app only

These only make sense in their own project, so they stay there and don't sync.

| Skill | Repo | What it's for |
|---|---|---|
| `shopping-basket-builder` | MorrisOS | The weekly supermarket shop for our house, stopping before payment |
| `household-inventory-check` | MorrisOS | What's already in the cupboards, so it isn't bought again |
| `write-like-brookwood-news` | brookwood-village | The village newsletter's voice, for every word on that site |

`transitions-dev` and `transitions-polish` in MorrisOS are from transitions.dev, not mine. They
stay in that app.

## Adding or changing one

- A skill every app could use goes here in `.claude/skills/`, gets added to `SKILLS` in
  `scripts/sync-skills.mjs` and to the skills page in `web/pages.mjs`, and gets a line in the
  table above.
- A skill for one project goes in that repo's `.claude/skills/` and gets a line in the second
  table.
- Change a shared skill here, never in an app's copy. The next sync overwrites the copy.
