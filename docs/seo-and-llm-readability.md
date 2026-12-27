# SEO and LLM readability

How the site stays understandable to search engines, AI crawlers, and LLM agents. Four systems work together; all of them are code, so they only stay accurate if they're updated alongside page changes.

## The four systems

### 1. `app/llms.txt/route.ts` → `/llms.txt`

A plain-text, markdown-formatted summary of what storeybox.co is, written for LLMs and agents following the [llms.txt convention](https://llmstxt.org). It covers the mission, a Naming section (storeybox.co is the company, booth is the product), product lines (booth live; home and circles unannounced), booth traction stats, key page links, journal essays, founders, and social profiles.

This matters more than usual here because the home page is a client-rendered visual experience with almost no crawlable text — llms.txt and the JSON-LD carry the meaning that the HTML doesn't.

Statically prerendered (`export const dynamic = "force-static"`).

### 2. `app/sitemap.ts` → `/sitemap.xml`

One entry per indexable route. `lastModified` values are hardcoded real dates, not `new Date()` — a build-time date would tell crawlers the whole site changed on every deploy.

### 3. `app/robots.ts` → `/robots.txt`

Allows everything for all agents, and explicitly allowlists AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, meta-externalagent, CCBot). Points at the sitemap.

### 4. Structured data (JSON-LD)

- `app/layout.tsx` — `Organization` + `WebSite`, rendered on every page. The single source of truth for who storeybox.co is, its founders, and social profiles.
- `app/booth/page.tsx` — `Service` node named "booth by storeybox.co", linked to the org via `@id` (`#organization`). The org is the `provider`; the booth is the service — keep that split so crawlers don't merge company and product.
- `app/blog/seo.ts` — `Article` schema per essay, built from its entry in `app/blog/posts.ts`.

Nodes reference each other by `@id`, so don't duplicate the Organization/WebSite nodes on individual pages.

Per-page `<meta>`/OpenGraph metadata lives in each page's `metadata` export; site-wide defaults (title template, OG image, robots directives) live in `app/layout.tsx`.

## Checklist: when pages change

**Adding or changing a journal essay**
1. Edit its entry in `app/blog/posts.ts` (bump `lastModified` for text changes). The sitemap, `/llms.txt`, page metadata, and JSON-LD all read from it.

**Adding any other page**
1. Add an entry to `app/sitemap.ts` with today's date as `lastModified`.
2. Add it to the "Key pages" list in `app/llms.txt/route.ts`.
3. Give the page a `metadata` export (title, description, canonical) and JSON-LD if it's a new content type.

**Meaningfully changing a page** (copy, sections, stats — not styling)
1. Bump that route's `lastModified` in `app/sitemap.ts`.
2. Check whether the description in `app/llms.txt/route.ts` is still accurate — especially anchors, stats, and product status.

**Removing a page**
1. Remove it from `app/sitemap.ts` and `app/llms.txt/route.ts`.

**Announcing a product** (home, circles)
1. Update the product lines in `app/llms.txt/route.ts` — they're currently listed as "in development: not yet announced".
2. Update the Organization description in `app/layout.tsx` if the framing changes.

## Verifying

```bash
npm run build   # /llms.txt, /robots.txt, /sitemap.xml should all appear as static (○) routes
npm run start   # then curl localhost:3000/llms.txt etc.
```

For JSON-LD, paste a page URL into [Google's Rich Results Test](https://search.google.com/test/rich-results) or [schema.org validator](https://validator.schema.org).
