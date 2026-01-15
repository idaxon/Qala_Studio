'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArtForm, Artwork } from '@/types';
import ArtworkGrid from '@/components/artwork/ArtworkGrid';

interface CategoryPageProps {
  category: ArtForm;
  artworks: Artwork[];
}

export default function CategoryPage({ category, artworks }: CategoryPageProps) {
  return (
    <div className="category-page">
      {/* Hero Section */}
      <section className="category-hero">
        {category.image && (
          <div className="hero-image">
            <Image
              src={category.image}
              alt={category.name}
              fill
              priority
              sizes="100vw"
            />
            <div className="hero-overlay" />
          </div>
        )}
        <div className="hero-content">
          <span className="hero-label">Art Form</span>
          <h1>{category.name}</h1>
          {category.origin && (
            <Link href={`/states/${category.origin.toLowerCase().replace(' ', '-')}`} className="hero-origin">
              From {category.origin}
            </Link>
          )}
        </div>
      </section>

      {/* Description Section */}
      <section className="category-description section">
        <div className="container">
          <div className="description-grid">
            <div className="description-main">
              <p className="lead">{category.description}</p>
            </div>
            {category.history && (
              <div className="description-history">
                <h2>History & Heritage</h2>
                <p>{category.history}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Artworks Section */}
      <section className="category-artworks section">
        <div className="container">
          <div className="section-header">
            <h2>{category.name} Artworks</h2>
            <span className="artwork-count">
              {artworks.length} {artworks.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
          <ArtworkGrid artworks={artworks} showArtForm={false} showState={true} />
        </div>
      </section>

      <style jsx>{`
        .category-page {
          min-height: 100vh;
        }

        .category-hero {
          position: relative;
          height: 50vh;
          min-height: 400px;
          display: flex;
          align-items: flex-end;
          padding: 3rem clamp(1rem, 4vw, 2rem);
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
          background: linear-gradient(
            to top,
            rgba(61, 50, 41, 0.8) 0%,
            rgba(61, 50, 41, 0.3) 50%,
            rgba(61, 50, 41, 0.1) 100%
          );
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: var(--container-max);
          margin: 0 auto;
          width: 100%;
        }

        .hero-label {
          display: inline-block;
          font-size: 0.6875rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--warm-gold);
          margin-bottom: 0.75rem;
        }

        .hero-content h1 {
          font-size: clamp(2.5rem, 6vw, 4rem);
          color: white;
          margin: 0 0 0.75rem;
        }

        .hero-origin {
          display: inline-block;
          font-size: 0.875rem;
          color: var(--cream);
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--cream);
          padding-bottom: 0.25rem;
          transition: color 0.2s ease;
        }

        .hero-origin:hover {
          color: white;
        }

        .category-description {
          background: white;
        }

        .description-grid {
          display: grid;
          gap: 3rem;
        }

        @media (min-width: 768px) {
          .description-grid {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
          }
        }

        .description-main .lead {
          font-size: 1.25rem;
          line-height: 1.8;
          color: var(--deep-brown);
        }

        .description-history h2 {
          font-size: 1rem;
          font-family: var(--font-body);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--terracotta);
          margin-bottom: 1rem;
        }

        .description-history p {
          font-size: 0.9375rem;
          line-height: 1.8;
        }

        .category-artworks {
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
