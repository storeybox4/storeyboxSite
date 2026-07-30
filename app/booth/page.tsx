import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BiolaAwardImage } from "../BiolaAwardImage";
import { HeroCut } from "../HeroCut";
import { HowIntroPhoto } from "../HowIntroPhoto";
import { StripSpread } from "../StripSpread";

const siteUrl = "https://www.storeybox.club";

export const metadata: Metadata = {
  title: "booth",
  description:
    "Storeybox booth is a physical storytelling booth that gives people a private cinematic film and analog photostrip to keep.",
  alternates: {
    canonical: "/booth",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "storeybox",
      url: siteUrl,
      logo: `${siteUrl}/assets/g12.png`,
      description:
        "Storeybox is a physical storytelling booth that gives people a private cinematic film and analog photostrip to keep.",
      sameAs: [
        "https://www.instagram.com/storeyboxhq/",
        "https://www.linkedin.com/company/storeybox",
      ],
      founder: [
        {
          "@type": "Person",
          name: "Guru Lingamallu",
          sameAs: "https://www.linkedin.com/in/gurul/",
        },
        {
          "@type": "Person",
          name: "Andreas Gabriel Johnson",
          sameAs: "https://www.linkedin.com/in/andreasgabrieljohnson/",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "storeybox",
      inLanguage: "en-US",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      description:
        "A physical storytelling booth, placed where life actually happens.",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#storytelling-booth`,
      name: "Storeybox storytelling booth",
      serviceType: "Physical storytelling booth",
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
      audience: [
        {
          "@type": "Audience",
          audienceType: "campuses",
        },
        {
          "@type": "Audience",
          audienceType: "cities",
        },
        {
          "@type": "Audience",
          audienceType: "events and venues",
        },
      ],
      description:
        "Storeybox helps people answer guided prompts in a physical booth, then leave with a photostrip and private story film.",
    },
  ],
};

export default function Booth() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <nav className="site-nav" aria-label="primary">
        <Link href="/booth" className="nav-logo">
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
          <a href="#how">how it works</a>
          <a href="#keepsake">what you keep</a>
          <a href="#locations">locations</a>
          <a href="#journal">journal</a>
          <a href="#waitlist">get access</a>
        </div>
        <a href="#locations" className="nav-cta">
          find a booth
        </a>
      </nav>

      <section id="hero">
        <div className="hero-bg" />
        <div className="hero-inner">
          <div className="hero-layout">
            <div className="hero-copy">
              <h1 className="hero-headline">
                <span className="hero-headline-line">storeybox</span>
              </h1>
              <p className="hero-tagline">
                a physical storytelling booth that leaves every user with a
                personal cinematic film &amp; an analog photostrip to keep
                forever.
              </p>
              <div className="hero-actions">
                <a href="#locations" className="btn-primary">
                  find a booth
                </a>
                <a href="#how" className="btn-ghost">
                  see how it works
                </a>
              </div>
            </div>

            <HeroCut />
          </div>
        </div>
      </section>

      <div id="stats">
        <div className="stats-inner">
          <div className="stat-item">
            <span className="stat-num">600+</span>
            <span className="stat-label">stories collected</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">150+</span>
            <span className="stat-label">people visited the booth</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">100%</span>
            <span className="stat-label">would do it again</span>
          </div>
          <div className="stat-item">
            <span className="stat-num stat-num-rating">
              <span className="stat-num-rating-star" aria-hidden="true">
                ★
              </span>
              <span className="stat-num-rating-score">
                <span className="stat-num-rating-val">4.6</span>
                <span className="stat-num-rating-scale">/5</span>
              </span>
            </span>
            <span className="stat-label">avg rating of experience</span>
          </div>
        </div>
      </div>

      <div id="how" className="bg-black">
        <div className="inner how-inner">
          <div className="how-layout">
            <header className="how-intro">
              <h2 className="section-headline">
                a booth designed{" "}
                <span className="section-headline-nowrap">
                  for real conversation
                </span>
              </h2>
              <HowIntroPhoto />
            </header>

            <ol className="steps-list">
              <li className="step">
                <span className="step-num" aria-hidden="true">
                  01
                </span>
                <div className="step-body">
                  <h3>step inside</h3>
                  <p>
                    When you spot storeybox, you&apos;re already invited in.
                    Come in alone or with someone who matters.
                  </p>
                </div>
              </li>
              <li className="step">
                <span className="step-num" aria-hidden="true">
                  02
                </span>
                <div className="step-body">
                  <h3>four questions</h3>
                  <p>
                    Prompts are written by people who care about good
                    conversation. The booth helps with pacing and flow; the
                    warmth and intent stay human.
                  </p>
                </div>
              </li>
              <li className="step">
                <span className="step-num" aria-hidden="true">
                  03
                </span>
                <div className="step-body">
                  <h3>leave with something to hold</h3>
                  <p>
                    A physical photo strip in your hand, plus a private film,
                    shot and finished so it feels like a memory.
                  </p>
                </div>
              </li>
              <li className="step">
                <span className="step-num" aria-hidden="true">
                  04
                </span>
                <div className="step-body">
                  <h3>yours alone, unless you say otherwise</h3>
                  <p>
                    Nothing is shared by default. Keep it, download it, or let
                    it go. Your story stays under your control.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>

      <div id="keepsake" className="bg-black">
        <div className="inner">
          <div className="artifact-grid">
            <div>
              <h2 className="section-headline">
                The story lives where you keep it.
              </h2>
              <p className="section-body">
                Carry it in your wallet. Tape it to your mirror. Tuck it in a
                book. Scan the QR and your story plays back, anytime, anywhere.
              </p>
            </div>

            <StripSpread />
          </div>
        </div>
      </div>

      <div id="testimonials" className="bg-black">
        <div className="inner">
          <div className="testimonials-header">
            <h2
              className="section-headline"
              style={{ maxWidth: 640, margin: "0 auto" }}
            >
              in their words
            </h2>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card mobile-only-testimonial">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p
                className="testimonial-quote testimonial-quote--shout"
                style={{ marginTop: -8 }}
              >
                Just absolute joy.
              </p>
              <span className="testimonial-attr">Lily R.</span>
            </div>

            <div className="testimonial-card featured">
              <div className="testimonial-featured-inner">
                <span className="quote-mark">&ldquo;</span>
                <p className="testimonial-quote">
                  I was struck while we were doing it that we might be watching
                  this video years later, and that this was acting as a sort of
                  time capsule, which meant a lot to me.
                </p>
                <span className="testimonial-attr">Drew M.</span>
              </div>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                It felt so honest and beautiful.
              </p>
              <span className="testimonial-attr">Chidinma O.</span>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                It opened up a way to talk about deeper stuff with friends.
              </p>
              <span className="testimonial-attr">Jaehee K.</span>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                I felt like I was on a podcast, and that was so fun.
              </p>
              <span className="testimonial-attr">Sally S.</span>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                We often avoid sappy conversations unless prompted. This was
                the prompt.
              </p>
              <span className="testimonial-attr">Audrey W.</span>
            </div>

            <div className="testimonial-card desktop-only-testimonial">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p
                className="testimonial-quote testimonial-quote--shout"
                style={{ marginTop: -8 }}
              >
                Just absolute joy.
              </p>
              <span className="testimonial-attr">Lily R.</span>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                It was nice to have the opportunity to reflect on our friendship
                and see how far we&apos;ve come.
              </p>
              <span className="testimonial-attr">Celina Y.</span>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                It made me reflect on moments I had forgotten about.
              </p>
              <span className="testimonial-attr">Ariss F.</span>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                It was a space where I could fully enjoy hanging with my friend
                and I absolutely cannot wait to watch it back later!
              </p>
              <span className="testimonial-attr">Elizabeth C.</span>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                it&apos;s so cute. i can&apos;t wait to look back at this after
                our wedding.
              </p>
              <span className="testimonial-attr">Abby J.</span>
            </div>
          </div>

          <div className="testimonials-swipe-hint" aria-hidden="true">
            <span className="testimonials-swipe-hint-line" />
            <span className="testimonials-swipe-hint-text">scroll</span>
            <span className="testimonials-swipe-hint-arrow">→</span>
          </div>
        </div>
      </div>

      <div id="locations" className="bg-black">
        <div className="inner">
          <div className="locations-header">
            <div>
              <h2
                className="section-headline"
                style={{ marginBottom: 0 }}
              >
                where we are
              </h2>
            </div>
          </div>

          <div className="location-list">
            <div className="location-item location-item-award">
              <span className="location-name">
                <span className="location-name-school location-name-school-biola">
                  Biola University
                </span>
              </span>
              <div className="location-meta">
                <span className="location-status status-live">
                  <span className="location-dot-live" />
                  One-day campus activation
                </span>
              </div>
              <figure className="location-award-preview">
                <p className="location-award-copy">
                  we captured 600+ student stories, tested our physical
                  storytelling experience, and received the impact award
                  for contributing to positive change in the campus community.
                </p>
                <BiolaAwardImage />
              </figure>
            </div>
            <div
              className="location-item"
              style={{ opacity: 0.35, pointerEvents: "none" }}
            >
              <span className="location-name">more places in the works</span>
              <div className="location-meta">
                <span
                  className="location-status"
                  style={{ color: "var(--muted)" }}
                >
                  <span className="location-dot-soon" />
                  coming soon
                </span>
                <span className="location-arrow">→</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="journal" className="bg-black">
        <div className="inner journal-inner">
          <div className="journal-header">
            <h2 className="section-headline" style={{ marginBottom: 0 }}>
              journal
            </h2>
          </div>

          <div className="journal-list">
            <Link href="/blog/why-storeybox-exists" className="journal-feature">
              <div className="journal-feature-body">
                <h3 className="journal-feature-title">why storeybox exists</h3>
                <p className="journal-feature-excerpt">
                  ask someone about the most important moments of their life,
                  and they rarely mention historical events. they tell you
                  about a conversation, a road trip, the day they met their
                  spouse. here&apos;s why those stories deserve a future.
                </p>
                <span className="journal-feature-cta">
                  read the essay{" "}
                  <span className="journal-feature-arrow">→</span>
                </span>
              </div>
              <div className="journal-feature-media">
                <Image
                  src="/assets/why-storeybox-exists.png"
                  alt="A luminous green landscape under a swirling field of stars"
                  width={480}
                  height={270}
                  sizes="(max-width: 900px) calc(100vw - 56px), 420px"
                />
              </div>
            </Link>

            <Link
              href="/blog/everyone-wants-to-be-seen"
              className="journal-feature"
            >
              <div className="journal-feature-body">
                <h3 className="journal-feature-title">
                  everyone wants to be seen
                </h3>
                <p className="journal-feature-excerpt">
                  after hundreds of storeybox pop-up conversations, one lesson
                  kept returning: people open up quickly when they are given
                  the space, attention, and permission to share what matters.
                </p>
                <span className="journal-feature-cta">
                  read the essay{" "}
                  <span className="journal-feature-arrow">→</span>
                </span>
              </div>
              <div className="journal-feature-media">
                <Image
                  src="/assets/storeybox.png"
                  alt="People using Storeybox at a pop-up"
                  width={1920}
                  height={1080}
                  sizes="(max-width: 900px) calc(100vw - 56px), 420px"
                />
              </div>
            </Link>
          </div>

          <div className="journal-swipe-hint" aria-hidden="true">
            <span className="journal-swipe-hint-line" />
            <span className="journal-swipe-hint-text">scroll</span>
            <span className="journal-swipe-hint-arrow">→</span>
          </div>
        </div>
      </div>

      <div id="waitlist" className="cta-section">
        <div className="cta-inner">
          <div>
            <h2 className="cta-headline">want storeybox near you?</h2>
          </div>
          <div className="cta-right">
            <p className="cta-body">
              We place storeybox in high-traffic spaces:{" "}
              <strong>campuses, cities, events, venues, and pop-ups</strong>
              . Tell us where to go next.
            </p>
            <div className="waitlist-cta">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSe4BYasJR_poDqHfGvPXVyCo7UNa4rmQ_fPAB15fOHDbfHCWQ/viewform?usp=publish-editor"
                className="btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                get access
              </a>
            </div>
          </div>
        </div>
      </div>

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
