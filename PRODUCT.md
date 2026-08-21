# PRODUCT.md

## Register

brand

The design **is** the product. This is a personal site whose entire job is to
make a stranger believe that one person can take a product from sketch to
revenue. There is no app behind it to serve.

## Product Purpose

souravsspace.dev is the portfolio of Sourav Ukil, a full-stack product engineer
in Dhaka, Bangladesh. Four products shipped solo: one acquired, two live, one in
progress. The site exists to convert a skim into a conversation.

The framing device is a native macOS application. The whole site lives inside a
window on a desktop: menubar, titlebar, Finder sidebar, toolbar, status bar. The
device is not a gag. It is the claim, made visually, that this person builds
things that feel like software rather than like web pages.

## Users

**Primary: a founder or hiring manager, 20 seconds in.** Opens the link on a
bright office monitor mid-morning, between other tabs. Skimming, not reading.
Needs to answer one question fast: has this person actually shipped, or only
practised? The word "acquired" has to land in the first fold.

**Secondary: an engineer evaluating depth.** Arrives from GitHub or a link in a
thread. Wants the stack, the reasoning, and evidence the writing is real. Will
click into a project story and read it properly.

**Tertiary: Sourav.** Owns and edits this. Content lives in `src/data/` so
copy changes never require touching components.

## Brand Voice

Three words: **workshop-warm, precise, unbragging.**

The physical object is a well-used Braun desk calculator sitting on warm cream
paper under a desk lamp. Confident, quiet, mechanical, not shiny.

Copy rules:
- Plain declaratives. "One of them sold." Not "successfully exited."
- Never inflate. Four products is four products.
- No em dashes.
- The work carries the boast, the sentences do not.

## Anti-References

Things this must not resemble:

- **The template developer portfolio.** Dark background, neon accent, monospace
  everything, a terminal window, a typewriter-effect tagline, a grid of skill
  badges with percentage bars.
- **The SaaS landing page.** Hero metric row, gradient text, three identical
  icon-heading-paragraph cards, testimonial carousel.
- **The editorial magazine.** Display serif, drop caps, broadsheet grid. This
  is not a magazine and the aesthetic would be borrowed.
- **Decorative glassmorphism.** Blur is used where macOS uses it, in chrome
  over scrolling content, and nowhere else.

## Strategic Principles

1. **The window must behave.** If back/forward, the sidebar, the theme switch or
   the clock are fake, the whole conceit collapses. Every control that looks
   real is real. Controls that cannot be real (the traffic lights) are marked
   decorative and are hidden from assistive tech rather than faked.

2. **Native scroll, always.** The macOS look must never cost scroll behaviour.
   Chrome sticks; the page itself scrolls. No inner scroll container for the
   main content.

3. **Vary the rhythm.** Project tiles are deliberately different sizes. The
   stack is a spec sheet, not cards. Writing is a row, not a card. Repetition
   reads as template.

4. **Motion carries meaning or it is cut.** The headline stagger establishes
   reading order. The marker draw emphasises the one fact that matters. Tile
   glyphs animate on hover to signal what the product does. Nothing animates
   for texture alone, and everything respects `prefers-reduced-motion`.

5. **Light first.** The scene is a bright office monitor at 11am. Dark mode
   exists because a Mac app respects the system appearance, not because dark is
   the default aesthetic for engineers.

## Content Constraints

- Real content only. No lorem, no placeholder avatars, no dead links.
- Copy on the story pages is drafted from Sourav's own summaries and is his to
  rewrite; it lives in `src/data/projects.ts` for that reason.
- Contact must work without JavaScript succeeding: a plain `mailto:` is the
  floor, the composer is the enhancement.
