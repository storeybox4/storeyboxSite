# storeybox site

The public website for [storeybox](https://www.storeybox.club) — a public benefit corporation building frontier infrastructure to preserve human memory. The first product is a physical storytelling booth that leaves each visitor with a private cinematic film and an analog photostrip.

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
| `/blog/everyone-wants-to-be-seen` | Essay on lessons from running storeybox pop-ups. |

Machine-readable routes: `/sitemap.xml`, `/robots.txt`, and `/llms.txt` — see [docs/seo-and-llm-readability.md](docs/seo-and-llm-readability.md).

The Earth scene settles over the visitor's own part of the world — the center of the country Vercel derives from their IP, never a finer point than that — see [docs/visitor-location.md](docs/visitor-location.md).

## Project structure

```
app/
  page.tsx               # home: stealth landing + gallery + Earth warp
  layout.tsx             # global metadata, Organization/WebSite JSON-LD
  globals.css            # all styles
  sitemap.ts             # sitemap.xml
  robots.ts              # robots.txt (AI crawlers allowlisted)
  llms.txt/route.ts      # llms.txt for LLM/agent consumption
  api/where/route.ts     # visitor's country centroid for the Earth scene
  api/where/countryCentroids.ts  # ISO country code → approximate country center
  booth/page.tsx         # booth product page (+ Service JSON-LD)
  blog/*/page.tsx        # journal essays (+ Article JSON-LD)
  InfiniteGallery.tsx    # draggable infinite photo wall on the home page
  EarthSequence.tsx      # three.js Earth scene behind "for the plot"
  where.ts               # memoized client fetch of /api/where, fired on landing
  HeroCut.tsx, HowIntroPhoto.tsx, StripSpread.tsx, BiolaAwardImage.tsx
                         # booth-page visual components
public/
  gallery/               # home-page gallery photos (photo-NN.jpg)
  earth/                 # textures for the Earth sequence
  assets/                # logos, blog images, misc art
```

## Conventions

- All user-facing site copy is lowercase (brand convention).
- Keep `/docs` and this README up to date as the code changes.
- When a page's content meaningfully changes or a page is added/removed, update the three machine-readable surfaces — the checklist lives in [docs/seo-and-llm-readability.md](docs/seo-and-llm-readability.md).
