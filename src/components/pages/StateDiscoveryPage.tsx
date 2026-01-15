'use client';

import Image from 'next/image';
import Link from 'next/link';
import { IndianState, ArtForm, Artwork } from '@/types';
import ArtworkGrid from '@/components/artwork/ArtworkGrid';

interface StateDiscoveryPageProps {
  state: IndianState;
  artworks: Artwork[];
  artForms: ArtForm[];
}

export default function StateDiscoveryPage({
  state,
  artworks,
  artForms,
}: StateDiscoveryPageProps) {
  return (
    <div className="state-page">
      {/* Hero Section */}
      <section className="state-hero">
        {state.image && (
          <div className="hero-image">
            <Image
              src={state.image}
              alt={`Art from ${state.name}`}
              fill
              priority
              sizes="100vw"
            />
            <div className="hero-overlay" />
          </div>
        )}
        <div className="hero-content">
          <span className="hero-label">Discover Art From</span>
          <h1>{state.name}</h1>
        </div>
      </section>

      {/* State Introduction */}
      <section className="state-intro section">
        <div className="container">
          <p className="intro-text">{state.description}</p>
        </div>
      </section>

      {/* Art Forms from State */}
      {artForms.length > 0 && (
        <section className="state-artforms section">
          <div className="container">
            <h2>Art Forms of {state.name}</h2>
            <div className="artforms-grid">
              {artForms.map((artForm) => (
                <Link
                  key={artForm.id}
                  href={`/discover/${artForm.slug}`}
                  className="artform-card"
                >
                  {artForm.image && (
                    <div className="artform-image">
                      <Image
                        src={artForm.image}
                        alt={artForm.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="artform-content">
                    <h3>{artForm.name}</h3>
                    <p>{artForm.description}</p>
                    <span className="view-artform">
                      Explore {artForm.name}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Artworks from State */}
      <section className="state-artworks section">
        <div className="container">
          <div className="section-header">
            <h2>All Artworks from {state.name}</h2>
            <span className="artwork-count">
              {artworks.length} {artworks.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
          <ArtworkGrid artworks={artworks} showArtForm={true} showState={false} />
        </div>
      </section>

      <style jsx>{`
        .state-page {
          min-height: 100vh;
        }

        .state-hero {
          position: relative;
          height: 60vh;
          min-height: 450px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .hero-image {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-image :global(img) {
          object-fit: cover;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(61, 50, 41, 0.5);
        }

        .hero-content {
          position: relative;
          z-index: 1;
        }

        .hero-label {
          display: block;
          font-size: 0.75rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--warm-gold);
          margin-bottom: 1rem;
        }

        .hero-content h1 {
          font-size: clamp(3rem, 8vw, 5rem);
          color: white;
          margin: 0;
        }

        .state-intro {
          background: white;
          text-align: center;
        }

        .intro-text {
          font-size: 1.25rem;
          line-height: 1.9;
          color: var(--deep-brown);
          max-width: 800px;
          margin: 0 auto;
        }

        .state-artforms {
          background: var(--cream);
        }

        .state-artforms h2 {
          font-size: 1.5rem;
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .artforms-grid {
          display: grid;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .artforms-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .artforms-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .artform-card {
          display: flex;
          flex-direction: column;
          background: white;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .artform-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .artform-image {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
        }

        .artform-image :global(img) {
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .artform-card:hover .artform-image :global(img) {
          transform: scale(1.05);
        }

        .artform-content {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .artform-content h3 {
          font-size: 1.25rem;
          margin: 0 0 0.75rem;
        }

        .artform-content p {
          font-size: 0.875rem;
          line-height: 1.6;
          flex: 1;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .view-artform {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: var(--terracotta);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-top: 1rem;
        }

        .view-artform svg {
          transition: transform 0.2s ease;
        }

        .artform-card:hover .view-artform svg {
          transform: translateX(4px);
        }

        .state-artworks {
          background: var(--ivory);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 2.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--cream);
        }

        .section-header h2 {
          font-size: 1.5rem;
          margin: 0;
        }

        .artwork-count {
          font-size: 0.875rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}
