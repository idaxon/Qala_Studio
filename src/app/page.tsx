'use client';

import Image from 'next/image';
import Link from 'next/link';
import { featuredArtworks, artForms, indianStates } from '@/lib/mockData';
import ArtworkGrid from '@/components/artwork/ArtworkGrid';

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section - Full Screen with Video */}
      <section className="hero">
        <div className="hero-background">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="hero-video"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" />
        </div>

        {/* Decorative Border Frame */}
        <div className="hero-frame">
          <div className="frame-corner top-left"></div>
          <div className="frame-corner top-right"></div>
          <div className="frame-corner bottom-left"></div>
          <div className="frame-corner bottom-right"></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <span>Est. 2024</span>
            <div className="badge-line"></div>
            <span>Digital Museum</span>
          </div>
          <h1>
            <span className="hero-pre">Celebrating India&apos;s</span>
            <span className="hero-title">Timeless Artisan Heritage</span>
          </h1>
          <p className="hero-description">
            A curated sanctuary of tribal paintings, handloom textiles, and indigenous
            craftsmanship—each piece a testament to centuries of tradition.
          </p>
          <div className="hero-actions">
            <Link href="/discover" className="btn-hero-primary">
              Enter the Collection
            </Link>
            <Link href="/about" className="btn-hero-secondary">
              Our Story
            </Link>
          </div>
        </div>

        <div className="scroll-indicator">
          <span>Scroll to Explore</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Museum Quote Section */}
      <section className="quote-section">
        <div className="container">
          <blockquote>
            <p>&ldquo;Art is not what you see, but what you make others see.&rdquo;</p>
            <cite>— Edgar Degas</cite>
          </blockquote>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro section">
        <div className="container">
          <div className="intro-content">
            <span className="intro-label">The Experience</span>
            <h2>Where Heritage Meets Discovery</h2>
            <div className="intro-divider"></div>
            <p>
              Qala is more than a gallery—it&apos;s a journey through the diverse artistic
              traditions of India. From the intricate Madhubani paintings of Bihar to the
              geometric Warli art of Maharashtra, each piece carries the fingerprint of its
              maker and the story of its land.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Artworks - Gallery Style */}
      <section className="featured section">
        <div className="container">
          <div className="section-header-elegant">
            <div className="header-line"></div>
            <span className="section-number">01</span>
            <h2>Featured Collection</h2>
            <p className="section-subtitle">Masterpieces selected for their cultural significance and artistic excellence</p>
          </div>
          <ArtworkGrid artworks={featuredArtworks} showState={true} />
          <div className="section-footer">
            <Link href="/discover" className="link-elegant">
              <span>View Complete Collection</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Art Forms Section - Premium Cards */}
      <section className="artforms section">
        <div className="container">
          <div className="section-header-elegant">
            <div className="header-line"></div>
            <span className="section-number">02</span>
            <h2>Art Forms</h2>
            <p className="section-subtitle">Ancient traditions preserved through generations of master artisans</p>
          </div>
          <div className="artforms-grid">
            {artForms.slice(0, 6).map((artForm, index) => (
              <Link
                key={artForm.id}
                href={`/discover/${artForm.slug}`}
                className={`artform-card artform-${index + 1}`}
              >
                <div className="artform-image">
                  {artForm.image && (
                    <Image
                      src={artForm.image}
                      alt={artForm.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                  <div className="artform-overlay">
                    <span className="artform-origin">{artForm.origin}</span>
                    <h3>{artForm.name}</h3>
                    <p className="artform-desc">{artForm.description}</p>
                    <span className="artform-count">{artForm.artworkCount} Works</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* States Discovery Section - Premium Image Cards */}
      <section className="states section">
        <div className="container">
          <div className="section-header-elegant light">
            <div className="header-line light"></div>
            <span className="section-number">03</span>
            <h2>Explore by Region</h2>
            <p className="section-subtitle">Each state tells a unique story through its artistic heritage</p>
          </div>
          <div className="states-grid">
            {indianStates.slice(0, 6).map((state, index) => (
              <Link
                key={state.id}
                href={`/states/${state.slug}`}
                className={`state-card state-card-${index + 1}`}
                style={{ position: 'relative', display: 'block', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', inset: 0 }}>
                  {state.image && (
                    <Image
                      src={state.image}
                      alt={state.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                  )}
                </div>
                <div className="state-overlay">
                  <div className="state-content">
                    <span className="state-region">Region</span>
                    <h3 className="state-name">{state.name}</h3>
                    <p className="state-desc">{state.description}</p>
                    <div className="state-meta">
                      <span className="state-count">{state.artworkCount} Artworks</span>
                      <span className="state-explore">
                        Explore
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Story Section */}
      <section className="story section">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <span className="section-label">Our Mission</span>
              <h2>Preserving the Living Heritage</h2>
              <p>
                Behind every artwork is an artisan whose skills have been honed over
                generations. At Qala, we connect you directly with these master
                craftspeople, ensuring that their traditions continue to thrive in
                the modern world.
              </p>
              <p>
                Each piece in our collection is verified for authenticity and comes
                with the story of its creation—the techniques, the materials, and the
                cultural significance that makes it unique.
              </p>
              <Link href="/about" className="link-elegant dark">
                <span>Learn About Our Journey</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="story-stats">
              <div className="stat-item">
                <span className="stat-number">100+</span>
                <span className="stat-label">Curated Artworks</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">6</span>
                <span className="stat-label">Art Forms</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">12</span>
                <span className="stat-label">Indian States</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Master Artisans</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Begin Your Journey</h2>
          <p>Discover the soul of Indian craftsmanship</p>
          <Link href="/discover" className="btn-cta">
            Explore the Collection
          </Link>
        </div>
      </section>

      <style jsx>{`
        .home-page {
          padding-top: 0;
        }

        /* Hero - Full Immersive Video Experience */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-video {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          min-width: 100%;
          min-height: 100%;
          width: auto;
          height: auto;
          object-fit: cover;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(61, 50, 41, 0.4) 0%,
            rgba(61, 50, 41, 0.5) 50%,
            rgba(61, 50, 41, 0.7) 100%
          );
        }

        .hero-frame {
          position: absolute;
          inset: 40px;
          pointer-events: none;
          z-index: 1;
        }

        .frame-corner {
          position: absolute;
          width: 80px;
          height: 80px;
          border-color: rgba(184, 149, 107, 0.5);
          border-style: solid;
        }

        .top-left {
          top: 0;
          left: 0;
          border-width: 1px 0 0 1px;
        }

        .top-right {
          top: 0;
          right: 0;
          border-width: 1px 1px 0 0;
        }

        .bottom-left {
          bottom: 0;
          left: 0;
          border-width: 0 0 1px 1px;
        }

        .bottom-right {
          bottom: 0;
          right: 0;
          border-width: 0 1px 1px 0;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 900px;
          padding: 2rem;
        }

        .hero-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .hero-badge span {
          font-size: 0.6875rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--warm-gold);
        }

        .badge-line {
          width: 60px;
          height: 1px;
          background: var(--warm-gold);
        }

        .hero h1 {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin: 0 0 2rem;
        }

        .hero-pre {
          font-family: var(--font-body);
          font-size: clamp(0.875rem, 2vw, 1rem);
          font-weight: 400;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--cream);
        }

        .hero-title {
          font-family: var(--font-heading);
          font-size: clamp(2.5rem, 7vw, 5rem);
          font-weight: 400;
          color: white;
          line-height: 1.1;
        }

        .hero-description {
          font-size: clamp(1rem, 2vw, 1.125rem);
          color: var(--cream);
          line-height: 1.8;
          max-width: 600px;
          margin: 0 auto 3rem;
          opacity: 0.9;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-hero-primary {
          padding: 1rem 2.5rem;
          background: var(--terracotta);
          color: white;
          font-size: 0.8125rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: none;
          transition: all 0.3s ease;
        }

        .btn-hero-primary:hover {
          background: white;
          color: var(--deep-brown);
        }

        .btn-hero-secondary {
          padding: 1rem 2.5rem;
          background: transparent;
          color: white;
          font-size: 0.8125rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: 1px solid rgba(255,255,255,0.4);
          transition: all 0.3s ease;
        }

        .btn-hero-secondary:hover {
          background: white;
          color: var(--deep-brown);
          border-color: white;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          z-index: 2;
        }

        .scroll-indicator span {
          font-size: 0.6875rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--cream);
          opacity: 0.7;
        }

        .scroll-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, var(--cream), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        /* Quote Section */
        .quote-section {
          background: var(--deep-brown);
          padding: 5rem 0;
          text-align: center;
        }

        .quote-section blockquote {
          margin: 0;
        }

        .quote-section p {
          font-family: var(--font-heading);
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-style: italic;
          color: var(--cream);
          margin: 0 0 1rem;
        }

        .quote-section cite {
          font-size: 0.875rem;
          color: var(--warm-gold);
          letter-spacing: 0.1em;
        }

        /* Intro Section */
        .intro {
          background: white;
          text-align: center;
          padding: 6rem 0;
        }

        .intro-content {
          max-width: 700px;
          margin: 0 auto;
        }

        .intro-label {
          display: inline-block;
          font-size: 0.6875rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--terracotta);
          margin-bottom: 1.5rem;
        }

        .intro h2 {
          font-size: clamp(2rem, 4vw, 2.5rem);
          margin-bottom: 1.5rem;
        }

        .intro-divider {
          width: 60px;
          height: 1px;
          background: var(--terracotta);
          margin: 0 auto 2rem;
        }

        .intro p {
          font-size: 1.125rem;
          line-height: 2;
        }

        /* Section Headers - Elegant Style */
        .section-header-elegant {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-header-elegant.light h2,
        .section-header-elegant.light .section-subtitle {
          color: var(--ivory);
        }

        .section-header-elegant.light .section-number {
          color: var(--warm-gold);
        }

        .header-line {
          width: 40px;
          height: 1px;
          background: var(--terracotta);
          margin: 0 auto 1.5rem;
        }

        .section-number {
          display: block;
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          color: var(--terracotta);
          margin-bottom: 0.75rem;
        }

        .section-header-elegant h2 {
          font-size: clamp(1.75rem, 3vw, 2.25rem);
          margin: 0 0 0.75rem;
        }

        .section-subtitle {
          font-size: 0.9375rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin: 0 auto;
        }

        .section-footer {
          text-align: center;
          margin-top: 4rem;
        }

        .link-elegant {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.8125rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--terracotta);
          transition: all 0.3s ease;
        }

        .link-elegant.dark {
          color: var(--deep-brown);
        }

        .link-elegant svg {
          transition: transform 0.3s ease;
        }

        .link-elegant:hover svg {
          transform: translateX(6px);
        }

        /* Featured Section */
        .featured {
          background: var(--ivory);
          padding: 6rem 0;
        }

        /* Art Forms Grid */
        .artforms {
          background: white;
          padding: 6rem 0;
        }

        .artforms-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .artforms-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: repeat(3, 280px);
          }

          .artform-1 { grid-row: span 2; }
          .artform-4 { grid-row: span 2; }
        }

        @media (min-width: 1024px) {
          .artforms-grid {
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: repeat(2, 320px);
          }

          .artform-1 { grid-row: span 2; }
          .artform-4 { grid-row: span 1; }
        }

        .artform-card {
          display: block;
          position: relative;
          overflow: hidden;
        }

        .artform-image {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 280px;
        }

        .artform-image :global(img) {
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .artform-card:hover .artform-image :global(img) {
          transform: scale(1.1);
        }

        .artform-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(61, 50, 41, 0.95) 0%,
            rgba(61, 50, 41, 0.4) 60%,
            rgba(61, 50, 41, 0.1) 100%
          );
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2rem;
          transition: background 0.3s ease;
        }

        .artform-card:hover .artform-overlay {
          background: linear-gradient(
            to top,
            rgba(61, 50, 41, 0.98) 0%,
            rgba(61, 50, 41, 0.7) 100%
          );
        }

        .artform-origin {
          font-size: 0.6875rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--warm-gold);
          margin-bottom: 0.5rem;
        }

        .artform-overlay h3 {
          font-size: 1.5rem;
          color: white;
          margin: 0 0 0.75rem;
        }

        .artform-desc {
          font-size: 0.875rem;
          color: var(--cream);
          opacity: 0;
          max-height: 0;
          overflow: hidden;
          transition: all 0.4s ease;
          margin: 0;
          line-height: 1.6;
        }

        .artform-card:hover .artform-desc {
          opacity: 0.9;
          max-height: 100px;
          margin-bottom: 1rem;
        }

        .artform-count {
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          color: var(--cream);
          opacity: 0.7;
        }

        /* States Section - Premium Image Cards */
        .states {
          background: var(--deep-brown);
          padding: 6rem 0;
        }

        .header-line.light {
          background: var(--warm-gold);
        }

        .states-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 640px) {
          .states-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .states-grid {
            grid-template-columns: repeat(3, 1fr);
            grid-template-rows: repeat(2, 280px);
          }

          .state-card-1 { grid-row: span 2; }
          .state-card-4 { grid-row: span 2; }
        }

        .state-card {
          position: relative;
          display: block;
          overflow: hidden;
          min-height: 240px;
        }

        .state-card :global(.state-image) {
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .state-card:hover :global(.state-image) {
          transform: scale(1.1);
        }

        .state-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(61, 50, 41, 0.95) 0%,
            rgba(61, 50, 41, 0.6) 50%,
            rgba(61, 50, 41, 0.3) 100%
          );
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2rem;
          transition: background 0.4s ease;
        }

        .state-card:hover .state-overlay {
          background: linear-gradient(
            to top,
            rgba(61, 50, 41, 0.98) 0%,
            rgba(61, 50, 41, 0.8) 100%
          );
        }

        .state-content {
          transform: translateY(20px);
          transition: transform 0.4s ease;
        }

        .state-card:hover .state-content {
          transform: translateY(0);
        }

        .state-region {
          display: block;
          font-size: 0.625rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--warm-gold);
          margin-bottom: 0.5rem;
        }

        .state-name {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          color: white;
          margin: 0 0 0.75rem;
        }

        .state-desc {
          font-size: 0.875rem;
          color: var(--cream);
          line-height: 1.6;
          opacity: 0;
          max-height: 0;
          overflow: hidden;
          margin: 0;
          transition: all 0.4s ease;
        }

        .state-card:hover .state-desc {
          opacity: 0.85;
          max-height: 80px;
          margin-bottom: 1rem;
        }

        .state-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
        }

        .state-count {
          font-size: 0.6875rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--cream);
          opacity: 0.7;
        }

        .state-explore {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.6875rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--warm-gold);
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.3s ease;
        }

        .state-card:hover .state-explore {
          opacity: 1;
          transform: translateX(0);
        }

        .state-explore svg {
          transition: transform 0.2s ease;
        }

        .state-card:hover .state-explore svg {
          transform: translateX(4px);
        }

        /* Story Section */
        .story {
          background: var(--ivory);
          padding: 6rem 0;
        }

        .story-grid {
          display: grid;
          gap: 4rem;
        }

        @media (min-width: 1024px) {
          .story-grid {
            grid-template-columns: 1fr 1fr;
            gap: 6rem;
            align-items: center;
          }
        }

        .section-label {
          display: block;
          font-size: 0.6875rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--terracotta);
          margin-bottom: 1rem;
        }

        .story-content h2 {
          font-size: clamp(1.75rem, 3vw, 2.25rem);
          margin-bottom: 1.5rem;
        }

        .story-content p {
          font-size: 1rem;
          line-height: 1.9;
          margin-bottom: 1.25rem;
        }

        .story-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .stat-item {
          text-align: center;
          padding: 2rem;
          background: white;
          border: 1px solid var(--cream);
        }

        .stat-number {
          display: block;
          font-family: var(--font-heading);
          font-size: 2.5rem;
          color: var(--terracotta);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        /* CTA Section */
        .cta-section {
          background: linear-gradient(135deg, var(--terracotta) 0%, var(--muted-rust) 100%);
          padding: 6rem 0;
          text-align: center;
        }

        .cta-section h2 {
          font-size: clamp(2rem, 4vw, 2.5rem);
          color: white;
          margin: 0 0 0.75rem;
        }

        .cta-section p {
          font-size: 1rem;
          color: rgba(255,255,255,0.9);
          margin: 0 0 2rem;
        }

        .btn-cta {
          display: inline-block;
          padding: 1.125rem 3rem;
          background: white;
          color: var(--deep-brown);
          font-size: 0.8125rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }

        .btn-cta:hover {
          background: var(--deep-brown);
          color: white;
        }

        /* Main Content Spacing */
        :global(.main-content) {
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
}
