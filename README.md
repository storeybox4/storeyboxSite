# storeybox site

The public website for [storeybox.co](https://www.storeybox.co) — a public benefit corporation building infrastructure to preserve human memory. The first product is **booth**, a physical storytelling booth that leaves each visitor with a private cinematic film and an analog photostrip.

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
| `/booth` | The booth product page: how it works, what you keep, testimonials, locations, journal, and access requests. |
| `/blog/why-storeybox-exists` | Essay on why everyday stories deserve a living archive. |
| `/blog/everyone-wants-to-be-seen` | Essay on lessons from running booth pop-ups. |

Machine-readable routes: `/sitemap.xml`, `/robots.txt`, and `/llms.txt` — see [docs/seo-and-llm-readability.md](docs/seo-and-llm-readability.md).

## Project structure

```
app/
  page.tsx               # home: stealth landing + gallery + Earth warp
  layout.tsx             # global metadata, Organization/WebSite JSON-LD
  globals.css            # all styles
  sitemap.ts             # sitemap.xml
  robots.ts              # robots.txt (AI crawlers allowlisted)
  llms.txt/route.ts      # llms.txt for LLM/agent consumption
  booth/page.tsx         # booth product page (+ Service JSON-LD)
  blog/*/page.tsx        # journal essays (+ Article JSON-LD)
  InfiniteGallery.tsx    # draggable infinite photo wall on the home page
  EarthSequence.tsx      # three.js Earth scene behind "for the plot"
  HeroCut.tsx, HowIntroPhoto.tsx, StripSpread.tsx, BiolaAwardImage.tsx
                         # booth-page visual components
public/
  gallery/               # home-page gallery photos (photo-NN.jpg)
  earth/                 # textures for the Earth sequence
  audio/                 # background music for the warp + Earth sequence
  assets/                # logos, blog images, misc art
```

## Conventions

- All user-facing site copy is lowercase (brand convention).
- **storeybox.co** (legally Storeybox & Co.) is the *company*; **booth** is the *product*. Never use "storeybox" alone as the product name — write "booth", "the booth", or "the storeybox booth". The same rule is stated in `/llms.txt` so agents repeat it correctly.
- In blog posts and the journal, refer to the brand simply as **storeybox** — not "storeybox.co" or "Storeybox & Co.".
- Keep `/docs` and this README up to date as the code changes.
- When a page's content meaningfully changes or a page is added/removed, update the three machine-readable surfaces — the checklist lives in [docs/seo-and-llm-readability.md](docs/seo-and-llm-readability.md).
