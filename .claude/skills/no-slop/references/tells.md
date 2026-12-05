# The tells

Each entry: what it looks like, why it reads as AI, what to do instead. The
script's rule name is in brackets where it can be found mechanically. Source
keys point to `sources.md`. Where sources disagree, it says so.

No single tell proves a machine made something. It's the cluster that gives
it away, the same as with writing (Wikipedia's guide says this of em dashes).
One pill is a pill. A pill, a gradient, an icon tile and a fade-up on the
same hero is a generated page.

The starting list was the "20 tells of AI design slop" that went round in
2026, credited to Charles Liu in the Oxfords skill's release notes [oxfords].
All 20 are here, marked ★, with the rest of what the research turned up.

## Type

**★ Instrument Serif** [instrument-serif]. Went from an agency face to "the
default output of LLM-assisted and vibe-coded web work" [hamid]. Instead:
choose a face for the product, or use the system's.

**The other default faces** [default-face, check]. Inter, Roboto, Arial and
system fonts left at default sizes [anthropic-skill]. Space Grotesk, which
Claude converges on even when told to vary [anthropic-article]. Contested:
Inter is a good screen face, and the tell is using it without choosing it
[canatselis, 925]. Watch the "distinctive" alternatives too: Anthropic's
article recommended Bricolage Grotesque, IBM Plex, Fraunces and JetBrains
Mono, so those are on their way to being defaults (inference, no source says
it yet).

**★ Excessive italics** [italic-accent]. One italic word or phrase in every
headline. Anthropic's skill names "accenting just a single word or phrase in a
headline" [anthropic-skill]; MengTo calls italics "a shortcut" [mengto].
Instead: let the sentence carry the emphasis, or use weight and size.

**★ Negative kerning** [tight-tracking, check]. Display tracking so tight the
letters collide, and the same tight tracking on body text [mengto]. Instead:
tighten only large display sizes, slightly, and leave body text alone.

**★ ALL CAPS subtitles and ★ eyebrows** [tracked-caps]. "A tracked-out
ALL-CAPS eyebrow label above every heading" [anthropic-skill]; Impeccable
has rules for the hero eyebrow chip and the kicker above a heading
[impeccable]. Instead: no label above the heading. If the heading needs one
to make sense, rewrite the heading.

**★ Excessive mono fonts** [mono-label, mono]. "A monospace face for small
data labels" [anthropic-skill], used for "tech vibes" [pixelslop] and to
"pretend to be technical" [mengto]. Instead: the text face, with
`font-variant-numeric: tabular-nums` for figures.

**Gradient text** [gradient-text]. pixelslop's highest severity [pixelslop];
an Impeccable rule [impeccable]. Instead: solid colour.

**★ Periods in titles** [heading-full-stop]. A full stop on every heading,
including fragments ("Built for speed."). Only the Charles Liu list names it
[oxfords]. Instead: no full stop on headings. A real sentence as a slide
title is different (see Decks).

**Title Case everywhere**. "Get Started Today For Free" [laith, wikipedia].
Instead: sentence case.

## Colour

**Purple and indigo** [ai-purple]. Tailwind UI used `bg-indigo-500` as its
placeholder, the tutorials copied it, and models learned it
[alanwest, prg]. "Purple-to-indigo gradients have become the Times New Roman
of AI-generated design" [fountain]. Instead: build the palette from something
true about the product: 1 main colour, 1 accent, neutrals [925].

**★ Colour shades and opacities** [opacity-tints, count]. Dozens of
`/10`, `/20`, `rgba(…, .1)` tints in place of a palette. Instead: real palette
steps, picked and checked for contrast.

**★ Gradient backgrounds** [gradient-wash, check]. Gradient washes as
decoration [anthropic-skill], aurora blobs, the "gradient blob on every SaaS
landing page" [builtin, hallmark]. Instead: flat colour. If the brand has a
gradient, use that one, sparingly.

**Neon on near-black** [neon-on-dark, check]. `#0a0a0a` with cyan
`#00d4ff` or acid green [pixelslop, mengto, anthropic-skill]. Instead: a
full tonal dark palette from the brand.

**Cream, serif and terracotta** [claude-palette, check]. The newer default:
cream near `#F4F1EA`, a serif, an accent near `#D97757` [anthropic-skill,
designrush]. One HN thread traces it to Claude's own output; others say it's
an older premium-SaaS look [hn-cream]. Either way, it now reads as generated.

**Low contrast**. Muted grey text that fails AA. The most common failure on
the web, on 79% of home pages [webaim]. Not AI-specific, but generated UI
leans on it for "subtle". Instead: check every pair.

## Surfaces and decoration

**Glow** [glow-shadow, radial-glow]. "Sparingly for emphasis. Never as default
treatment" [laith]. Radial light with "no physical or narrative source"
[mengto]. Instead: cut it, or keep 1 for a moment that earns it.

**Glass** [glass]. Glassmorphism with no real foreground and background
[mengto]. "One glass element per page maximum" [laith]. Instead: a solid
surface, unless content really moves underneath it (a sticky bar over a
scrolling page is fair).

**Blobs** [blob]. Blurred colour shapes floating behind content [hallmark].
Instead: nothing.

**Texture: grain, dot grids, stripes** [grain, dot-grid, check]. Uniform
texture and decorative grids [mengto]. Instead: only if the brand is printed
matter or the grid means something.

**★ Dithering and ★ ASCII images** [dither-ascii, check]. Contested: most
writing treats these as a reaction against AI polish, part of "retro
minimalism", not as something models produce [uxtools]. They've been on
enough generated sites since 2025 to read as a pose. Instead: only if it's
genuinely the product's material (a terminal tool, a game).

**Side stripe** [side-stripe]. A coloured border down one side of a card.
"The most recognisable tell of AI-generated interfaces" [impeccable].
Instead: a heading, an icon that means something, or nothing.

**★ Squircles** [squircle, rounded]. Large radius on everything, and the same
radius regardless of size [anthropic-skill, uncodixfy]. Only the Charles Liu
list names squircles themselves. Instead: radius from the system, smaller on
small things, nested radius smaller than its parent.

**One soft shadow on everything** [default-shadow, check]. "The same soft
grey shadow (rgba(0,0,0,.1))" [anthropic-skill]. Instead: the system's
elevation steps, used only for things that are actually raised.

## Layout

**The landing page skeleton**. Centred hero, badge, headline, subline, 2
buttons, logo strip, 3 feature cards, testimonial, pricing, FAQ, CTA band.
"Almost every website on the Internet takes inspiration from two sources:
Stripe and Linear" [nordcraft]. Lovable, Bolt and v0 default to it [hn-v0].
Contested: standard pages often convert better [startupik]. Instead: start
from what the visitor needs to see first, and cut sections you have nothing
real for.

**3 equal cards** . "Three features in boxes below, each with an icon"
[superdesign]; "the layout Tailwind tutorials used to demonstrate a grid"
[925]. Instead: a list, a table, a single strong example, or uneven columns
weighted by importance.

**★ Containers with borders** [borders, count]. "Everything is a card, and
every card weighs the same" [saasui]. Borders on every surface because
"background hierarchy is weak" [mengto]. Cards inside cards [pixelslop,
design-taste]. Instead: group with space and type. Box only what's a real
object (something you can select, drag or open).

**★ Overusing dividers** [dividers, count]. A rule under every row
[oxfords]. Instead: space between groups. A divider where space can't do it.

**The broadsheet**. "Hairline rules, zero border-radius, and dense
newspaper-like columns" is now on Anthropic's list too [anthropic-skill]. The
overcorrection.

**Uniform spacing**. "Perfectly even spacing with no rhythm" [saasui]; every
gap and padding the same [pixelslop]. Instead: tight within a group, bigger
between groups, biggest between sections.

**Everything centred** [pixelslop]. Instead: left-align text people read.
Centre a single short line if anything.

**Bento**. Contested. Flagged when used "because it is fashionable"
[mengto]; recommended as the fix for identical grids by others [laith]. It
only reads as a decision when one cell is genuinely more important [21st].

**★ Section numbering** [section-number, check]. 01/02/03 on things that
aren't steps, to "imitate editorial structure" [anthropic-skill, mengto].
Instead: numbers only on a real sequence.

## Components

**★ Tags and pills** [pill-badge, check]. Pills on everything, and the hero
pill that "repeats information already present" [mengto, oxfords]. Instead:
pills for real status, tags and filters only.

**Icon tiles** [icon-tile, check]. "Large rounded icons (often in colored
circles)" above every heading [pixelslop]. Instead: icons inline with a
label, or no icon.

**Emoji and sparkles** [emoji, sparkles]. "The AI-generated interface has
discovered emojis and will not stop using them" [fountain]. Emoji are
"OS-rendered typography, not part of the design system" [hallmark]. Nobody
reads the sparkle as "AI", and 73% read a similar star as "favourite"
[nng-sparkles]. Instead: 1 consistent icon set with labels.

**Default icon set**. Lucide or Heroicons untouched, mixed families [mengto].
Weak source on Lucide specifically (a rival icon vendor) [hugeicons].
Instead: 1 family, sized and weighted to match the type.

**Arrows on links** [link-arrow]. "A '→' appended to link and button text"
[anthropic-skill]. Instead: words that say where it goes.

**Middle-dot metadata** [middle-dot, check]. "A · B · C" [anthropic-skill].
Instead: a sentence, or separate lines.

**★ Code breadcrumbs** [code-breadcrumb, check]. `// features`, `~/about`,
`$ whoami`, `[ section ]` as labels [oxfords]. Instead: plain labels, or
none.

**Pulsing dots** [pulse, check]. "Pretend that data is live" [mengto].
Instead: only for something live, stopped when it resolves.

**Pricing highlight** [most-popular, check]. A highlighted tier that isn't
substantively different, marked with "arbitrary gradient or glow" [mengto].
Instead: highlight only on evidence.

**Marquee** [marquee, check]. Auto-scrolling strips "hide content" [mengto].
Instead: a still row, or nothing.

**shadcn left at defaults**. Slate greys, Inter at default sizes, one
radius [kiwi]. Contested: the library isn't the problem, leaving it
untouched is [dsc]. Instead: theme it from the brand.

**Vague buttons** [vague-action, check]. "Submit", "Continue", "Learn more"
alone [logrocket, nng-learnmore]. Instead: name the action ("Save changes")
and keep the verb through the flow ("Publish", then "Published")
[anthropic-skill].

## Imagery

**★ Over-the-top detailed UI**. Over-detailed mock dashboards and fake
product shots [oxfords], fake dashboards "presented as evidence" [mengto].
Instead: real screenshots, cropped to the part that matters.

**Fake chrome** [fake-window]. Browser bars with traffic-light dots, phone
frames, IDE windows [hallmark, oxfords]. Instead: the real thing, in a plain
frame if it needs one.

**Abstract heroes**. "Blurred gradients, atmospheric textures, and abstract
forms" [designrush]; "no visual concept was chosen" [mengto]. Instead: the
product, the people, the place.

**Generated photos**. Plastic, too-smooth, too-symmetrical finish, bad
hands and signage [utsubo]. Airbrushed skin and even light [creativebloq].
Contested: retouched stock shares these, and most people can't tell [clutch].
The yellow cast in ChatGPT images [popularai]. Instead: real photos. If you
generate, correct the colour, check details, and don't present it as real.

**Stock team**. "The diverse team smiling at a laptop in an impossibly
well-lit office" [utsubo]; floating-torso illustrations [builtin]. Instead:
your real team, or no people.

**Generic metaphor icons**. Lightbulb, handshake, gear, rocket [plusai].

**Missing OG image**. A link that unfurls as a grey box [utsubo]. Stale
copyright years [kaplich]. Small, but they read as nobody checked.

## Motion

**Fade-up on everything** [fade-up, check]. "Fade-and-slide-up entrances on
each section and hover transitions on every card" [anthropic-skill]; Anthropic's
own earlier article recommended staggered reveals [anthropic-article].
Instead: content is there when you arrive. Animate what changed.

**Hover lift** [hover-lift]. Every card rising on hover. No strong source,
on every ban list. Instead: a colour or border change, on things you can
actually click.

**Bounce** [bounce, check]. Overshoot on layout [pixelslop]. Instead: no
bounce on structural moves. A spring for a reward, if anything.

**Endless motion**. Spinning rings, pulsing dots, bouncing arrows that
never stop; parallax everywhere [laith]. Parallax testing left users
unimpressed and less in control [nng-parallax]; scrolljacking breaks user
control [nng-scrolljack].

**transition-all** [transition-all, check] [pixelslop]. Instead: name the
property.

**Cursor glow** [cursor-glow, check]. A light that follows the mouse.
Unsourced beyond ban lists [design-taste].

What good motion looks like: frequency decides whether something animates at
all, keyboard actions aren't animated, UI animation stays under about 300ms
[kowalski]; animations are interruptible and repetition becomes a burden
[rauno]; "a single orchestrated moment... lands better than scattered
effects" [anthropic-skill].

## Product UI

**Dashboard for everything**. The product is "just a series of dashboards"
[saasui]. Instead: lay each screen out by the task: editor, list and detail,
guided setup.

**4 metric cards and a hero number**. "Big number (48-72px), small label
beneath it" [pixelslop]; four generic metric cards as a default [saasui].
Instead: the 1 number that matters, in context ("12 invoices overdue").

**Sparklines and donuts as decoration**. Sparklines that "look data-driven
but convey no actual information" [pixelslop]; the donut in the top corner
[builtin]. Donuts are contested: Few says length beats angle [few], Tableau
defends them where a pie works [tableau].

**Missing states**. Models build the demo, so empty, loading and error get
skipped [canatselis]. Design 8: default, hover, focus, active, disabled,
loading, error, success [design-taste]. Empty states should explain status
and offer the next step [nng-empty]. Skeletons only for full-page loads, and
shaped like the real page [nng-skeleton].

**Modals for everything**. Modals were for errors or states that need action
now [nng-modal].

**Div buttons and missing ARIA**. `<div onClick>` in most generated
interactive components, ARIA state nearly always missing [masterdev].

## Charts

**Broken charts**. 22 of 178 ChatGPT charts unusable; missing units,
out-of-context labels and truncated axes most common [vibeviz]. Months
sorted alphabetically, brand colours ignored [medium-ada].

**Rainbow scales** for ordered data [borland]. Contested [ware].

**3D for impact**, "very likely to mislead" [google-traps].

Instead: simple bars and lines [datawrapper], units on every axis, zero
baselines for bars, time in order, the brand's colours.

## ★ Overly detailed diagrams

Too many boxes and arrows: 23% of 87 AI Mermaid diagrams were too complex
[sonar]; Mermaid layouts get messy past about 10 nodes [aukedh]; generated
diagrams include components that don't exist [ilograph]. Instead: small,
scoped diagrams tied to the real system, with a legend.

## Decks and docs

Slide titles as fragments; same palette, icon grid and 3 columns on every
deck [fastco-decks, plusai, singlegrain]. Bold label and colon on every
bullet, paragraphs all the same length [every]. Instead: titles that are
sentences making the point.

## Copy that comes with the look

`write-like-trev` and `ux-writing` own copy. These are the ones tied to the
look.

**★ Verbose, redundant text**. "Our Features" headings [pixelslop], text that
restates the heading.

**Swappable hero lines** [hype-words]. "Unlock your potential", "Build
faster. Ship smarter." [systeme, 925]. Test: could it "sit on top of a CRM, a
Slack competitor, or a standing desk"? [kerry]. Would the founder say it out
loud? [canatselis]

**Fake proof** [placeholder-proof, round-stat]. Jane Doe, Sarah Johnson,
Acme, TechCorp, 10,000+ users, 99.9%, 5-star [laith, ankush, design-taste].
Fake testimonials are illegal in the US since October 2024 [ftc]. Instead:
say there are none yet, or link real ones.

**Errors that apologise** [oops-error]. "Oops… Something went wrong!" leaves
no next step [logrocket]. Instead: what happened and what to do.
