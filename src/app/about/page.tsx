'use client';

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <h1>About Qala</h1>
          <p className="hero-subtitle">
            A living digital museum celebrating India&apos;s timeless artisan heritage
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="about-section section">
        <div className="container">
          <div className="content-block">
            <span className="section-label">Our Mission</span>
            <h2>Preserving Heritage, Empowering Artisans</h2>
            <p>
              Qala was born from a simple yet profound belief: that India&apos;s artistic
              heritage deserves to be celebrated, preserved, and shared with the world.
              We are not a marketplace—we are a museum, a storyteller, and a bridge
              between generations of craftspeople and those who appreciate their work.
            </p>
            <p>
              Each artwork in our collection carries the fingerprint of its maker and
              the soul of its land. From the intricate Madhubani paintings of Bihar to
              the geometric Warli art of Maharashtra, we document and present these
              treasures with the reverence they deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section section">
        <div className="container">
          <span className="section-label">Our Values</span>
          <h2>What We Believe</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Authenticity</h3>
              <p>
                Every piece we feature is verified for authenticity and comes directly
                from master artisans or their recognized communities.
              </p>
            </div>
            <div className="value-card">
              <h3>Cultural Storytelling</h3>
              <p>
                We believe art is incomplete without its story. Each artwork is
                presented with its cultural context, history, and the narrative of
                its creation.
              </p>
            </div>
            <div className="value-card">
              <h3>Artisan First</h3>
              <p>
                The craftspeople are the heroes of our story. We work to ensure their
                skills are recognized, their traditions preserved, and their livelihoods
                supported.
              </p>
            </div>
            <div className="value-card">
              <h3>Regional Diversity</h3>
              <p>
                India is a tapestry of artistic traditions. We celebrate this diversity
                by featuring art forms from every corner of the country.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section section">
        <div className="container">
          <div className="contact-content">
            <span className="section-label">Get in Touch</span>
            <h2>We&apos;d Love to Hear From You</h2>
            <p>
              Whether you&apos;re an artisan, a collector, or simply curious about
              Indian art, we welcome your questions and conversations.
            </p>
            <a href="mailto:hello@qala.art" className="contact-email">
              hello@qala.art
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-page {
          min-height: 100vh;
        }

        .about-hero {
          background: var(--deep-brown);
          padding: 5rem 0;
          text-align: center;
        }

        .about-hero h1 {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          color: var(--ivory);
          margin: 0 0 1rem;
        }

        .hero-subtitle {
          font-size: 1.125rem;
          color: var(--cream);
          opacity: 0.9;
        }

        .about-section {
          background: white;
        }

        .content-block {
          max-width: 700px;
        }

        .section-label {
          display: block;
          font-size: 0.6875rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--terracotta);
          margin-bottom: 0.75rem;
        }

        .content-block h2 {
          margin-bottom: 1.5rem;
        }

        .content-block p {
          font-size: 1.0625rem;
          line-height: 1.9;
          margin-bottom: 1.25rem;
        }

        .values-section {
          background: var(--ivory);
        }

        .values-section h2 {
          margin-bottom: 2.5rem;
        }

        .values-grid {
          display: grid;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .value-card {
          background: white;
          padding: 2rem;
          border-left: 3px solid var(--terracotta);
        }

        .value-card h3 {
          font-size: 1.125rem;
          margin: 0 0 0.75rem;
        }

        .value-card p {
          font-size: 0.9375rem;
          line-height: 1.7;
          margin: 0;
        }

        .contact-section {
          background: white;
          text-align: center;
        }

        .contact-content {
          max-width: 500px;
          margin: 0 auto;
        }

        .contact-content h2 {
          margin-bottom: 1rem;
        }

        .contact-content p {
          margin-bottom: 2rem;
        }

        .contact-email {
          display: inline-block;
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--terracotta);
        }

        .contact-email:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
