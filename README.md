# storeybox site

The public website for [storeybox.co](https://www.storeybox.co), which is building infrastructure to preserve human memory. The first product is **booth**, a physical storytelling booth that leaves each visitor with a private cinematic film and an analog photostrip.

> **booth lives in its own repo.** The booth product page moved to
> [booth.storeybox.co](https://booth.storeybox.co), built from
> [`storeybox4/booth-site`](https://github.com/storeybox4/booth-site).
> `/booth` here is a permanent redirect to it (see `next.config.ts`). Booth
> copy, components and photography belong in that repo, not this one.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- [three.js](https://threejs.org) via `@react-three/fiber` and `@react-three/drei` for the Earth sequence on the home page
- Plain CSS in `app/globals.css` (no CSS framework)

## Development

```bash
npm install
npm run dev        # start dev server
npm run dev:clean  # clear .next cache, then start dev server
npm run build      # production build
npm run lint       # eslint
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Stealth landing: mission headline, product lines (booth · home · circles), infinite photo gallery, and a click-through warp into an interactive Earth scene ("for the plot"). |
| `/booth` | Permanent redirect to [booth.storeybox.co](https://booth.storeybox.co). |
| `/blog/why-storeybox-exists` | Essay on why everyday stories deserve a living archive. |
| `/blog/everyone-wants-to-be-seen` | Essay on lessons from running booth pop-ups. |

Machine-readable routes: `/sitemap.xml`, `/robots.txt`, and `/llms.txt` — see [docs/seo-and-llm-readability.md](docs/seo-and-llm-readability.md).

## Project structure

```
app/
  page.tsx               # home: stealth landing + gallery + Earth warp
  layout.tsx             # global metadata, Organization/WebSite JSON-LD
  globals.css            # all styles
  site.ts                # company and booth site URLs
  sitemap.ts             # sitemap.xml
  robots.ts              # robots.txt (AI crawlers allowlisted)
  llms.txt/route.ts      # llms.txt for LLM/agent consumption
  blog/
    posts.ts             # essay titles, descriptions, dates (one entry each)
    seo.ts               # page metadata + Article JSON-LD from an entry
    PostLayout.tsx       # everything around an essay's text
    PostNav.tsx          # nav used by PostLayout
    PostFooter.tsx       # footer used by PostLayout
    <slug>/page.tsx      # essay text only
  InfiniteGallery.tsx    # draggable infinite photo wall on the home page
  EarthSequence.tsx      # three.js Earth scene behind "for the plot"
  Wordmark.tsx           # company wordmark, used by the home page and posts
public/
  gallery/               # home-page gallery photos (photo-NN.jpg)
  earth/                 # textures for the Earth sequence
  audio/                 # background music for the warp + Earth sequence
  assets/                # logos, blog images, misc art
```

### Adding a journal essay

1. Add an entry to `app/blog/posts.ts` and include it in the `posts` list. The sitemap and `/llms.txt` pick it up from there.
2. Create `app/blog/<slug>/page.tsx` with the text inside `<PostLayout>`, following an existing essay.
3. Add its card to `app/journal.ts` in [`storeybox4/booth-site`](https://github.com/storeybox4/booth-site).

## Conventions

- All user-facing site copy is lowercase (brand convention).
- **storeybox.co** (legally Storeybox & Co.) is the *company*; **booth** is the *product*. Never use "storeybox" alone as the product name — write "booth", "the booth", or "the storeybox booth". The same rule is stated in `/llms.txt` so agents repeat it correctly.
- In blog posts and the journal, refer to the brand simply as **storeybox** — not "storeybox.co" or "Storeybox & Co.".
- Keep `/docs` and this README up to date as the code changes.
- Booth changes go to [`storeybox4/booth-site`](https://github.com/storeybox4/booth-site). If you add a booth link here, point it at `https://booth.storeybox.co`, not `/booth`.
- When a page's content meaningfully changes or a page is added/removed, update the three machine-readable surfaces — the checklist lives in [docs/seo-and-llm-readability.md](docs/seo-and-llm-readability.md).
