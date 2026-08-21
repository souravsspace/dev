# souravsspace.dev

The personal site of Sourav Ukil, a full-stack product engineer in Dhaka,
Bangladesh.

The site is framed as a native macOS application. The whole thing lives inside
a window on a desk: titlebar, toolbar, Finder sidebar, status bar. That is the
argument, made visually, rather than stated in copy.

Live at [souravsspace.dev](https://souravsspace.dev).

## Stack

- [TanStack Start](https://tanstack.com/start) on Vite 8, with file-based
  routing via TanStack Router
- React 19 and TypeScript
- Tailwind CSS v4, tokens declared in `src/styles.css`
- [Base UI](https://base-ui.com) primitives, shadcn-style local components
- Motion for animation
- Biome via [ultracite](https://www.ultracite.ai) for lint and format
- Vitest for tests

## Getting started

Requires [Bun](https://bun.sh) (a `bun.lock` is committed) and Node 22+ for the
generator scripts.

```bash
bun install
bun run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `bun run dev` | Dev server on port 3000 |
| `bun run build` | Production build to `dist/` |
| `bun run preview` | Serve the build locally |
| `bun run typecheck` | `tsc --noEmit` |
| `bun run check` | Lint and format check |
| `bun run fix` | Apply lint and format fixes |
| `bun run test` | Vitest, single run |

Two generators are run by hand, not on build:

```bash
node scripts/generate-sitemap.mjs    # writes public/sitemap.xml
node scripts/generate-portrait.mjs   # public/me.svg -> src/components/portfolio/portrait-art.ts
```

Run the sitemap generator after adding a project or a post. It reads the same
data the site renders, so a stale sitemap means a route is missing from search.

## Layout

```
src/
  data/          projects.ts, writing.ts, site.ts
  routes/        __root.tsx, index.tsx, work.$slug.tsx, writing.*.tsx
  components/
    shell/       window chrome: titlebar, toolbar, sidebar, status bar
    portfolio/   the page sections
    art/         hand-built SVG glyphs for each product
    ui/          shared primitives
  hooks/         use-media-query, use-scroll-spy
  lib/           utils, motion presets
scripts/         sitemap and portrait generators
public/          static assets, sitemap.xml, robots.txt
```

### Editing content

All copy lives in `src/data/`. Components read from it, so changing a headline,
adding an essay, or shipping a new project never means touching a component.

- `site.ts` is the person: name, role, location, availability, socials, nav
- `projects.ts` is the work, including the long-form project stories
- `writing.ts` is the essays; reading time is derived, not written by hand

After editing `projects.ts` or `writing.ts`, regenerate the sitemap.

## Design notes

Two documents carry the reasoning, and they are worth reading before changing
anything visual:

- [`DESIGN.md`](./DESIGN.md) is the system. Colour tokens, type scale, spacing,
  motion, and why each choice was made. The site is light only and very nearly
  monochrome; the two surviving colours each mean something specific.
- [`PRODUCT.md`](./PRODUCT.md) is the purpose. Who the site is for, what it has
  to prove in the first twenty seconds, the brand voice, and an explicit list of
  things it must not resemble.

`CLAUDE.md` holds working guidelines for AI coding assistants in this repo.

## License

No license. The code is public to read, the content and design are not free to
reuse.
