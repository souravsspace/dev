# PRODUCT.md

## Register

brand

The design **is** the product. This is a personal site whose entire job is to
make a stranger believe that one person can take a product from sketch to
revenue. There is no app behind it to serve.

## Product Purpose

souravsspace.dev is the portfolio of Sourav Ukil, a full-stack product engineer
in Dhaka, Bangladesh. Four products shipped solo: one acquired, one in
acquisition, one live, one in progress. The site exists to convert a skim into
a conversation.

The framing device is a native macOS application. The whole site lives inside a
window on a desktop: titlebar, toolbar, Finder sidebar, status bar. The device
is not a gag. It is the claim, made visually, that this person builds things
that feel like software rather than like web pages.

There is no menubar above the window. It duplicated the sidebar's navigation
and put a clock on screen that nobody came for.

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

1. **The window must behave.** If back/forward or the sidebar are fake, the
   whole conceit collapses. Every control that looks real is real. Controls
   that cannot be real (the traffic lights) are marked decorative and hidden
   from assistive tech rather than faked. This is also why the contact composer
   has no formatting toolbar and no send button that pretends to send.

2. **Native scroll, always.** The macOS look must never cost scroll behaviour.
   Chrome sticks; the page itself scrolls. No inner scroll container for the
   main content, and nothing in the window may carry an `overflow` value other
   than `visible`, because that turns it into a scrollport and silently kills
   every `sticky` descendant.

3. **Vary the rhythm.** Project tiles are deliberately different sizes. The
   stack is a spec sheet, not cards. The one essay gets the full width rather
   than sitting in a list of one. Repetition reads as template.

4. **Motion carries meaning or it is cut.** The headline stagger establishes
   reading order. The marker draw emphasises the one fact that matters. Tile
   glyphs animate on hover to signal what the product does. Nothing animates
   for texture alone, and everything respects `prefers-reduced-motion`.

5. **Light only.** The scene is a bright office monitor at 11am, and the site
   commits to it. There is no dark mode and no appearance toggle: a control
   offering one option is a fake control, and the whole premise here is that
   the controls are real.

6. **Colour has to mean something.** The palette is monochrome. Green marks
   something running, and the marker ring under "sold" is the single warm mark
   on the page, kept only because a black ring around black type disappears.
   Nothing else is allowed to be coloured for decoration.

## Content Constraints

- Real content only. No lorem, no placeholder avatars, no dead links.
- Copy on the story pages is drafted from Sourav's own summaries and is his to
  rewrite; it lives in `src/data/projects.ts` for that reason.
- Contact must work without JavaScript succeeding: a plain `mailto:` is the
  floor, the composer is the enhancement.
