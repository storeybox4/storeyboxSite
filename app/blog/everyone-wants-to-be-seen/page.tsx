import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const siteUrl = "https://storeybox.club";
const postPath = "/blog/everyone-wants-to-be-seen";
const title =
  "everyone wants to be seen: what running storeybox pop-ups taught us about human connection";
const description =
  "After hundreds of Storeybox pop-up conversations, one lesson kept returning: people open up quickly when they are given the space, attention, and permission to share what matters.";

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
  headline:
    "Everyone Wants to Be Seen: What Running Storeybox Pop-Ups Taught Us About Human Connection",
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

export default function EveryoneWantsToBeSeen() {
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
          <Link href="/#how">how it works</Link>
          <Link href="/#keepsake">what you keep</Link>
          <Link href="/#locations">locations</Link>
          <Link href="/#journal">journal</Link>
          <Link href="/#waitlist">get access</Link>
        </div>
        <Link href="/#locations" className="nav-cta">
          find a booth
        </Link>
      </nav>

      <article className="post">
        <div className="post-inner">
          <Link href="/#journal" className="post-back">
            ← journal
          </Link>

          <header className="post-header">
            <h1 className="post-title">everyone wants to be seen</h1>
            <p className="post-subtitle">
              what running storeybox pop-ups taught us about human connection
            </p>
          </header>

          <div className="post-body">
            <p>
              When we started running Storeybox pop-ups, we thought we were
              testing a product.
            </p>
            <p>In reality, we were learning something about people.</p>
            <p>
              Over the course of hundreds of conversations, we watched
              strangers, friends, couples, and family members step into a booth
              and answer questions about their lives. Some conversations were
              funny. Others were emotional. Many surprised us.
            </p>
            <p>
              What surprised us most, however, was how quickly people opened
              up.
            </p>
            <p>
              Given the space and permission to share, most people don&apos;t
              need much encouragement to talk about what matters to them.
            </p>
            <p>
              People told stories about friendship, family, identity, love,
              loss, hope, and regret. The circumstances were always different,
              but the underlying emotions were remarkably similar. A college
              student talking about a close friend and a parent talking about
              their child might be describing completely different experiences,
              yet both were often expressing the same things: gratitude,
              belonging, uncertainty, pride, or love.
            </p>
            <p>The details varied. The emotions rarely did.</p>
            <p>
              That observation changed the way we think about human
              connection.
            </p>
            <p>
              It&apos;s easy to focus on what separates people. Different
              backgrounds, different beliefs, different experiences. But after
              listening to story after story, those differences begin to matter
              a little less. Beneath them, people are often wrestling with the
              same questions, carrying the same hopes, and searching for the
              same sense of meaning.
            </p>
            <p>
              We also learned that people are hungry for in-person connection.
            </p>
            <p>
              That may sound obvious, but the response to Storeybox
              consistently reinforced it. In an age where most interaction is
              mediated through screens, there is something powerful about
              sitting across from another person and giving them your full
              attention for ten minutes.
            </p>
            <p>
              Storeybox is intentionally designed around that idea.
              Participants enter with a friend, family member, or partner and
              are guided through prompts designed to spark conversation. The
              booth creates a comfortable environment. The software facilitates
              the discussion. Together, they create a space where people can
              focus entirely on one another.
            </p>
            <p>What emerged from those conversations was not what we expected.</p>
            <p>
              The stories people remembered most were rarely dramatic. They
              weren&apos;t about awards, achievements, or major public
              milestones. More often, they were about family traditions, old
              friendships, meaningful conversations, or small moments that
              became important only in retrospect.
            </p>
            <p>
              The moments that shape our lives are often ordinary while
              we&apos;re living them.
            </p>
            <p>Only later do we realize how much they mattered.</p>
            <p>That lesson sits at the heart of Storeybox.</p>
            <p>
              We started with the goal of preserving memories. Running pop-ups
              convinced us that preserving memories is only part of the mission.
              Creating spaces where those memories can be shared may be just as
              important.
            </p>
            <p>
              After hundreds of conversations, our biggest takeaway is
              surprisingly simple:
            </p>
            <p>People want to be seen.</p>
            <p>People want to be heard.</p>
            <p>People want to be understood.</p>
            <p className="post-closing">
              Given the opportunity, they are remarkably willing to offer that
              gift to others as well.
            </p>
          </div>

          <div className="post-cta">
            <Link href="/#waitlist" className="btn-primary">
              want storeybox near you?
            </Link>
          </div>
        </div>
      </article>

      <footer>
        <div className="footer-left">
          <div className="footer-logo">
            storeybox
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
              storeybox is a dedicated space.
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
              href="https://www.instagram.com/storeyboxhq/"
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
