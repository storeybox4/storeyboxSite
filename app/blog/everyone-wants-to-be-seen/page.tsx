import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "../../Wordmark";

const siteUrl = "https://www.storeybox.co";
const postPath = "/blog/everyone-wants-to-be-seen";
const title =
  "everyone wants to be seen: what running booth pop-ups taught us about human connection";
const description =
  "After hundreds of conversations inside the storeybox booth, one lesson kept returning: people open up quickly when they are given the space, attention, and permission to share what matters.";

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
    "Everyone Wants to Be Seen: What Running Booth Pop-Ups Taught Us About Human Connection",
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
            <h1 className="post-title">everyone wants to be seen</h1>
            <p className="post-subtitle">
              what running booth pop-ups taught us about human connection
            </p>
          </header>

          <div className="post-body">
            <p>
              When we started running booth pop-ups, we thought we were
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
              What surprised us most was not that people had stories. It was
              how little prompting they needed once they realized someone was
              actually listening.
            </p>
            <p>
              One participant spent ten minutes talking about the weekly phone
              calls he still has with his grandmother. Another talked about the
              last conversation she had with a friend before they moved across
              the country.
            </p>
            <p>
              Different stories, same feeling: wanting someone to know they
              mattered.
            </p>
            <p>
              After listening to story after story, we started to understand
              connection differently. People don&apos;t struggle to tell
              stories. They struggle to find spaces where someone is genuinely
              listening.
            </p>
            <p>
              The booth is intentionally designed around that idea.
              Participants enter with a friend, family member, or partner and
              are guided through prompts designed to spark conversation. The
              booth creates a comfortable environment. The software facilitates
              the discussion. Together, they create a space where people can
              focus entirely on one another.
            </p>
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
            <p>That lesson sits at the heart of everything we build.</p>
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
            <p>
              People aren&apos;t looking for attention. They&apos;re looking for
              recognition.
            </p>
            <p>They want to be seen.</p>
            <p>They want to be heard.</p>
            <p>They want to be understood.</p>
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
