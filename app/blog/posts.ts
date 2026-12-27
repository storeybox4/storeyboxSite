// The facts about each journal essay: what it is called, how it is described,
// and when it last changed. Page metadata, JSON-LD, the sitemap and llms.txt
// are all derived from this list. The essay text lives in <slug>/page.tsx.
export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  /** Browser-tab and share-card title, when it differs from `title`. */
  metaTitle?: string;
  /** Title-case headline for the Article JSON-LD. */
  headline: string;
  description: string;
  /** One-line summary for llms.txt. */
  llmsSummary: string;
  /** Bump when the essay meaningfully changes (YYYY-MM-DD). */
  lastModified: string;
};

export const whyStoreyboxExists: Post = {
  slug: "why-storeybox-exists",
  title: "why storeybox exists",
  subtitle: "preserving the poetry of everyday life",
  headline: "Why Storeybox Exists: Preserving the Poetry of Everyday Life",
  description:
    "Human beings understand the world through stories — yet most lives are forgotten. Why we're building a living archive of human memory, one story at a time.",
  llmsSummary:
    "human beings understand the world through stories, yet most lives are forgotten — why storeybox is building a living archive of human memory, one story at a time.",
  lastModified: "2026-08-25",
};

export const everyoneWantsToBeSeen: Post = {
  slug: "everyone-wants-to-be-seen",
  title: "everyone wants to be seen",
  subtitle: "what running booth pop-ups taught us about human connection",
  metaTitle:
    "everyone wants to be seen: what running booth pop-ups taught us about human connection",
  headline:
    "Everyone Wants to Be Seen: What Running Booth Pop-Ups Taught Us About Human Connection",
  description:
    "After hundreds of conversations inside the storeybox booth, one lesson kept returning: people open up quickly when they are given the space, attention, and permission to share what matters.",
  llmsSummary:
    "after hundreds of conversations inside the booth, one lesson kept returning — people open up quickly when given the space, attention, and permission to share what matters.",
  lastModified: "2026-08-25",
};

/** Every essay, in the order the sitemap and llms.txt list them. */
export const posts: Post[] = [whyStoreyboxExists, everyoneWantsToBeSeen];

export const postPath = (post: Post) => `/blog/${post.slug}`;
