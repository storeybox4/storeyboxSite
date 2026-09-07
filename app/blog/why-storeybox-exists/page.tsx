import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "../../Wordmark";

const siteUrl = "https://www.storeybox.co";
const postPath = "/blog/why-storeybox-exists";
const title = "why storeybox exists";
const description =
  "Human beings understand the world through stories — yet most lives are forgotten. Why we're building a living archive of human memory, one story at a time.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: postPath,
  },
  openGraph: {
    title: `${title} | storeybox`,
    description,
    url: postPath,
    siteName: "storeybox",
    type: "article",
    images: [
      {
        url: "/share-preview.png",
        width: 1920,
        height: 1080,
        alt: "future you is watching",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | storeybox`,
    description,
    images: ["/share-preview.png"],
  },
};

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Why Storeybox Exists: Preserving the Poetry of Everyday Life",
  description,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${siteUrl}${postPath}`,
  },
  publisher: {
    "@type": "Organization",
    name: "storeybox",
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/assets/g12.png`,
    },
  },
  author: {
    "@type": "Organization",
    name: "storeybox",
    url: siteUrl,
  },
};

export default function WhyStoreyboxExists() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData),
        }}
      />

      <nav className="site-nav" aria-label="primary">
        <Link href="/" className="nav-logo">
          <Image
            src="/assets/g12.png"
            alt="storeybox"
            width={1024}
            height={1024}
            className="nav-logo-img"
            sizes="36px"
            priority
          />
        </Link>
        <div className="nav-links">
          <a href="https://booth.storeybox.co/#how">how it works</a>
          <a href="https://booth.storeybox.co/#keepsake">what you keep</a>
          <a href="https://booth.storeybox.co/#locations">locations</a>
          <a href="https://booth.storeybox.co/#journal">journal</a>
          <a href="https://booth.storeybox.co/#waitlist">get access</a>
        </div>
        <a href="https://booth.storeybox.co/#locations" className="nav-cta">
          find a booth
        </a>
      </nav>

      <article className="post">
        <div className="post-inner">
          <a href="https://booth.storeybox.co/#journal" className="post-back">
            ← journal
          </a>

          <header className="post-header">
            <h1 className="post-title">why storeybox exists</h1>
            <p className="post-subtitle">
              preserving the poetry of everyday life
            </p>
          </header>

          <div className="post-body">
            <p>
              Ask someone about the most important moments of their life, and
              they rarely mention historical events. They tell you about a
              conversation. A road trip. The day they met their spouse. The
              advice their grandfather gave them.
            </p>
            <p>
              Human beings understand the world through stories. Long before
              books or the internet, stories carried knowledge from one
              generation to the next: what mattered, what to avoid, who we
              were.
            </p>
            <p>
              Yet despite all our technology, human stories are disappearing
              every day.
            </p>

            <h2>Most Lives Are Forgotten</h2>
            <p>
              History remembers a tiny fraction of humanity: kings,
              presidents, inventors, celebrities.
            </p>
            <p>
              But what about the mother who crossed an ocean to build a better
              life for her children? The grandfather whose stories made every
              family gathering memorable? The countless ordinary moments that
              shaped a life?
            </p>
            <p>
              For most of human history, those stories vanished when the
              people who carried them passed away. The overwhelming majority
              of human experience has been lost forever, not because it lacked
              value, but because nobody preserved it.
            </p>

            <h2>We Record Everything Except What It Meant</h2>
            <p>
              On the surface, memory preservation looks like a solved problem.
            </p>
            <p>
              Almost everyone carries a camera. We take billions of photos
              every day. Storage is cheap.
            </p>
            <p>
              But we&apos;ve become very good at preserving moments and very
              bad at preserving what those moments meant.
            </p>
            <p>
              A photograph shows where someone stood. A story tells you why
              that moment mattered.
            </p>
            <p>
              A video of a birthday party shows who attended. A story reveals
              what everyone was feeling.
            </p>
            <p>
              Stories carry a kind of knowledge no textbook holds: how to
              recover from failure, what it feels like to raise a family,
              which sacrifices are worth making. They don&apos;t just tell us
              what happened. They tell us what it meant.
            </p>
            <p>
              And when that meaning disappears, something irreplaceable
              disappears with it.
            </p>

            <h2>Why It Matters</h2>
            <p>
              The stories we inherit, where our family came from, how our
              parents met, what sacrifices made our opportunities possible,
              help us answer some of life&apos;s most fundamental questions.
            </p>
            <p>Who am I?</p>
            <p>Where did I come from?</p>
            <p>What kind of life do I want to live?</p>
            <p>
              But stories do more than connect us to our families. They
              connect us to our friends, our communities, and the people whose
              lives intersect with our own. They help us understand one
              another across generations, cultures, and experiences.
            </p>
            <p>
              When stories are preserved, generations stay connected. That
              matters for families, communities, and humanity as a whole.
            </p>

            <h2>What Storeybox Is Building</h2>
            <p>
              Storeybox began with a simple belief: every life
              contains history worth preserving.
            </p>
            <p>That belief led to a simple question:</p>
            <p>
              What if human stories could be captured, preserved, and
              connected across generations?
            </p>
            <p>We are building a living archive of human memory.</p>
            <p>
              An archive where people can share the moments that shaped them,
              the lessons they learned, the people they loved, and the
              experiences that defined their lives.
            </p>
            <p>
              The goal is not simply to store recordings. It is to preserve
              human experience in a way that remains searchable, discoverable,
              and meaningful long into the future.
            </p>
            <p>
              A grandchild should be able to hear how their grandparents
              experienced the world. Future generations should be able to
              understand not only what happened in our time, but what it felt
              like to live through it.
            </p>
            <p>
              The stories shared between friends, families, coworkers,
              classmates, neighbors, and communities carry the history of what
              it means to be human. They help us understand one another across
              generations, cultures, and experiences.
            </p>
            <p>
              Storeybox exists to preserve those stories before they
              disappear. The first place we do it is booth, our physical
              storytelling booth.
            </p>
            <p>
              Because the most meaningful stories rarely make headlines.
            </p>
            <p>
              They&apos;re told around dinner tables, during
              late-night conversations, and in quiet moments between people
              who care about one another.
            </p>
            <p className="post-closing">Those stories deserve a future.</p>
          </div>

          <div className="post-cta">
            <a href="https://booth.storeybox.co/#waitlist" className="btn-primary">
              want a booth near you?
            </a>
          </div>
        </div>
      </article>

      <footer>
        <div className="footer-left">
          <div className="footer-logo">
            <Wordmark className="footer-wordmark" />
            <span className="footer-pbc">a public benefit corporation</span>
          </div>
          <div className="footer-manifesto">
            <p className="footer-manifesto-lead">stories are disappearing.</p>
            <p>
              not because they aren&apos;t told,
              <br />
              but because they aren&apos;t held.
            </p>
            <p>
              the booth is a dedicated space.
              <br />
              for stories worth keeping.
            </p>
            <p className="footer-manifesto-sig">
              <a
                href="https://www.linkedin.com/in/gurul/"
                className="footer-sig-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                guru
              </a>{" "}
              and{" "}
              <a
                href="https://www.linkedin.com/in/andreasgabrieljohnson/"
                className="footer-sig-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                andreas
              </a>
            </p>
          </div>
        </div>
        <div className="footer-right-col">
          <div className="footer-right">
            <a
              href="https://www.instagram.com/storeybox.co/"
              target="_blank"
              rel="noopener noreferrer"
            >
              instagram
            </a>
            <a
              href="https://www.linkedin.com/company/storeybox"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin
            </a>
          </div>
          <p className="footer-plot">for the plot</p>
        </div>
      </footer>
    </>
  );
}
