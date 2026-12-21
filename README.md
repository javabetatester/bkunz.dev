# bkunz.dev

The personal site of Bernardo Kunz: DevX, tooling, platform and AI engineering. A static, prerendered React site with the products he builds, a post per release, and a log of studies and discoveries.

**Live:** [bkunz.dev](https://bkunz.dev) · **Languages:** Português (default), English, Español

## What is in it

| Route | What it shows |
| --- | --- |
| `/` | The headline, the four products (vxc, vtc, shinsoku, mitoshi) and the latest posts |
| `/work` | The full career track, background and focus |
| `/projects` | The four products, then every other project |
| `/project/:slug` | A technical doc per project: bootstrap, how it works, low level, decisions, files |
| `/posts`, `/post/:slug` | Releases, daily notes, discoveries and studies, each with the date of the work it describes |

Every route exists in three languages (`/` in Portuguese, `/en`, `/es`) and is prerendered to static HTML. `Ctrl K` opens a palette that searches pages, projects, posts and the text of every doc and post section.

## Stack

- **React 19 + TypeScript**, routed by **React Router 8** in framework mode with `ssr: false`: every route is prerendered at build time, the client hydrates.
- **Vite 8** and **Tailwind CSS 4**; design tokens live as CSS custom properties in [`app/app.css`](app/app.css).
- **Space Grotesk**, **Noto Sans** and **JetBrains Mono**, self-hosted; white by default, with a dark theme behind a switch in the footer. Tokens and the speech-bubble shape come from the live design system.
- The home graph is a tree without cycles: the owner at the centre, versatile.sh and the personal projects as children, the products below them. Its data, texts, screens and relations live in [`app/content/graph.ts`](app/content/graph.ts); a click opens the project over the home. Logos are in `public/logos/`.
- Isometric figures are plain SVG drawn by a small projection kernel ([`app/components/iso/kernel.tsx`](app/components/iso/kernel.tsx)), no image assets.
- Hosted on **Cloudflare Workers Static Assets**; hashed assets are cached as immutable ([`public/_headers`](public/_headers)).

## Run it

```bash
pnpm install
pnpm dev          # http://127.0.0.1:5173
pnpm check        # typecheck + collision lint
pnpm build        # prerendered site in build/client
pnpm preview      # serve the build on :4173
```

Node 26 and pnpm 9 are what it is built with.

## Layout

```text
app/
  root.tsx                 html shell, theme, not-found page, dev-only collision probe
  routes.ts                one layout per language; whoami, work, projects, posts, project/:slug, post/:slug
  routes/                  page modules
  components/
    layout/                header, footer, command palette
    home/                  hero, project graph and its panels, product cards
    docs/                  doc shell with the side panel, blocks, project list, work timeline
    iso/                   projection kernel, project scenes, section scenes
    dev/                   collision probe (development only)
  content/
    copy.ts                interface text in en, es, pt-br
    experience.ts          roles, stack badges, specs, projects, experience
    products.ts            the four products on the home page
    projects.ts            the project list
    docs/<slug>.ts         one technical doc per project (typed blocks)
    posts/<slug>.ts        one post per file, picked up automatically
    searchIndex.ts         the full-text index the palette loads on demand
scripts/lint-collision.mjs a static check for boxes that can collide
```

## Writing content

- **A post** is a file in `app/content/posts/` exporting a `Post` ([`types.ts`](app/content/posts/types.ts)). `date` is the date of the work it describes; `published` is the day it went live. Set `draft: true` to keep it out of the build.
- **A project doc** is a file in `app/content/docs/` made of typed blocks: paragraphs, code, steps, tables, callouts, files, images, bar charts, flow graphs and isometric scenes. Code is coloured by the small tokenizer in `app/lib/highlight.ts`. Sections are grouped into `start`, `how`, `deep`, `decisions` and `reference`, which is how the side panel lists them.
- Numbers in posts and docs come from a measurement or a cited source, with their conditions.

## Checks

- `pnpm typecheck`: React Router type generation and `tsc --noEmit`.
- `pnpm lint:collision`: fails when an element combines a fixed aspect ratio with a minimum size at the same breakpoint, the pattern that pushes a card into its neighbour.
- In development, a probe outlines in red any sibling boxes that overlap and in orange any box that overflows its parent.

## Deploy

```bash
pnpm ship              # preview on workers.dev
pnpm ship:production   # bkunz.dev and www.bkunz.dev
```

The Worker serves `build/client` with `html_handling: drop-trailing-slash` and the SPA fallback as the 404 page ([`wrangler.jsonc`](wrangler.jsonc)).

## License

Code under the [MIT License](LICENSE). Written content (posts and project docs) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): reuse it with attribution.
