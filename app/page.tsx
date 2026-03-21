import Image from "next/image";

export default function Home() {
  return (
    <>
      <nav>
        <a href="#" className="nav-logo">
          storeybox
        </a>
        <div className="nav-links">
          <a href="#how">how it works</a>
          <a href="#locations">locations</a>
          <a href="#waitlist">get access</a>
        </div>
        <a href="#waitlist" className="nav-cta">
          find a booth
        </a>
      </nav>

      <section id="hero">
        <div className="hero-bg" />
        <div className="hero-inner">
          <h1 className="hero-headline">
            <span className="hero-headline-line">step inside.</span>
            <span className="hero-headline-line line-italic">four questions.</span>
            <span className="hero-headline-line hero-headline-nowrap">take something real.</span>
          </h1>
          <p className="hero-positioning">
            A physical storytelling booth, placed where life actually happens.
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
      </section>

      <div id="stats">
        <div className="stats-inner">
          <div className="stat-item">
            <span className="stat-num">
              4.6<sup>/5</sup>
            </span>
            <span className="stat-label">avg enjoyment</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">100%</span>
            <span className="stat-label">would do it again</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">~7 min</span>
            <span className="stat-label">avg session</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">yours</span>
            <span className="stat-label">always private</span>
          </div>
        </div>
      </div>

      <div id="how" className="bg-dark">
        <div className="inner">
          <div className="how-grid">
            <div>
              <h2 className="section-headline">
                a quiet room that already knows how to talk to you
              </h2>
              <div className="steps-list" style={{ marginTop: 52 }}>
                <div className="step">
                  <span className="step-num">01</span>
                  <div className="step-content">
                    <h3>step inside</h3>
                    <p>
                      Find storeybox wherever it shows up. No booking, no setup.
                      Just walk in.
                    </p>
                  </div>
                </div>
                <div className="step">
                  <span className="step-num">02</span>
                  <div className="step-content">
                    <h3>answer four questions</h3>
                    <p>
                      AI-curated prompts, designed by humans, guide you and
                      whoever you&apos;re with. No performance required.
                    </p>
                  </div>
                </div>
                <div className="step">
                  <span className="step-num">03</span>
                  <div className="step-content">
                    <h3>take something real</h3>
                    <p>
                      Walk out with a physical photo strip and a private,
                      cinema-quality video. Yours forever.
                    </p>
                  </div>
                </div>
                <div className="step">
                  <span className="step-num">04</span>
                  <div className="step-content">
                    <h3>it stays yours</h3>
                    <p>No default sharing. Full control, always.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="booth-wrap">
              <div className="booth-halo" />
              <div className="booth-halo" />
              <div className="booth-halo" />
              <div className="booth-outer">
                <div className="booth-scan-line" />
                <div className="booth-header">
                  <span className="booth-header-text">storeybox</span>
                </div>
                <div className="booth-curtain-area" />
                <div className="booth-light" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black">
        <div className="inner">
          <div className="testimonials-header">
            <h2
              className="section-headline"
              style={{ maxWidth: 640, margin: "0 auto" }}
            >
              from people who&apos;ve been inside
            </h2>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card featured">
              <div style={{ flex: 1 }}>
                <span className="quote-mark">&ldquo;</span>
                <p
                  className="testimonial-quote"
                  style={{ marginTop: -12 }}
                >
                  I was struck while we were doing it that we might be watching
                  this video years later, and that this was acting as a sort of
                  time capsule, which meant a lot to me.
                </p>
                <span
                  className="testimonial-attr"
                  style={{ display: "block", marginTop: 24 }}
                >
                  Drew Magro
                </span>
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

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                It&apos;s so cute. I can&apos;t wait to use it at our wedding.
              </p>
              <span className="testimonial-attr">Abby J.</span>
            </div>

            <div className="testimonial-card">
              <span className="quote-mark" style={{ fontSize: 40 }}>
                &ldquo;
              </span>
              <p className="testimonial-quote" style={{ marginTop: -8 }}>
                It was nice to have the opportunity to reflect on our friendship
                and see how far we&apos;ve come.
              </p>
              <span className="testimonial-attr">Celina Ynion</span>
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
          </div>
        </div>
      </div>

      <div className="bg-dark2">
        <div className="inner">
          <div className="artifact-grid">
            <div>
              <h2 className="section-headline">
                something
                <br />
                to hold onto
              </h2>
              <p className="section-body">
                Every session ends with a physical photo strip, a real object you
                carry in your wallet, tape to a mirror, or tuck into a book.
                Scan the QR and your story plays back, anytime, anywhere. It
                lives where you keep it, not on a server you&apos;ll forget
                about.
              </p>
            </div>

            <div className="strip-visual">
              <div className="photo-strip">
                <Image
                  src="/assets/strip-women.png"
                  alt="storeybox photo strip: scan for video, four session photos and prompts"
                  width={341}
                  height={1024}
                  sizes="(max-width: 900px) 28vw, 17vw"
                />
              </div>
              <div className="photo-strip">
                <Image
                  src="/assets/strip-men.png"
                  alt="storeybox photo strip sample with QR and interview frames"
                  width={341}
                  height={1024}
                  sizes="(max-width: 900px) 28vw, 17vw"
                />
              </div>
            </div>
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
                where storeybox appears
              </h2>
            </div>
            <a
              href="#waitlist"
              className="btn-ghost"
              style={{ flexShrink: 0 }}
            >
              request a location
            </a>
          </div>

          <div className="location-list">
            <div className="location-item">
              <span className="location-name">
                La Mirada, CA · Biola University
              </span>
              <div className="location-meta">
                <span className="location-status status-live">
                  <span className="location-dot-live" />
                  live
                </span>
                <span className="location-arrow">→</span>
              </div>
            </div>
            <div className="location-item">
              <span className="location-name">
                Seattle, WA · University of Washington
              </span>
              <div className="location-meta">
                <span className="location-status status-soon">
                  <span className="location-dot-soon" />
                  coming soon
                </span>
                <span className="location-arrow">→</span>
              </div>
            </div>
            <div
              className="location-item"
              style={{ opacity: 0.35, pointerEvents: "none" }}
            >
              <span className="location-name">another place</span>
              <div className="location-meta">
                <span
                  className="location-status"
                  style={{ color: "var(--muted)" }}
                >
                  <span className="location-dot-soon" />
                  request it
                </span>
                <span className="location-arrow">→</span>
              </div>
            </div>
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
              We place storeybox in high-traffic spaces:
              <br />
              campuses, cities, events, and pop-ups.
              <br />
              Tell us where to go next.
            </p>
            <div className="waitlist-form">
              <div className="input-row">
                <input
                  className="waitlist-input"
                  type="email"
                  placeholder="your email address"
                  aria-label="Email address"
                />
                <button className="btn-primary-sm" type="submit">
                  get access
                </button>
              </div>
              <p className="form-note">
                no spam, just a message when we arrive.
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <div className="footer-left">
          <div className="footer-logo">storeybox</div>
          <div className="footer-tagline">
            a place where human memory lives.
          </div>
        </div>
        <div className="footer-right">
          <a href="#">instagram</a>
          <a href="#">contact</a>
          <a href="#">privacy</a>
          <a href="https://storeybox.club">storeybox.club</a>
        </div>
      </footer>
    </>
  );
}
