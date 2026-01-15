'use client';

import Link from 'next/link';
import { artForms } from '@/lib/mockData';
import Image from 'next/image';

export default function ArtFormsPage() {
  return (
    <div className="artforms-page">
      <div className="page-header">
        <div className="container">
          <h1>Art Forms of India</h1>
          <p>
            Each art form carries centuries of tradition, technique, and cultural significance.
            Discover the stories behind India&apos;s most treasured artistic traditions.
          </p>
        </div>
      </div>

      <section className="artforms-list section">
        <div className="container">
          {artForms.map((artForm, index) => (
            <Link
              key={artForm.id}
              href={`/discover/${artForm.slug}`}
              className={`artform-item ${index % 2 === 1 ? 'reverse' : ''}`}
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
              </div>
              <div className="artform-content">
                <span className="artform-origin">{artForm.origin}</span>
                <h2>{artForm.name}</h2>
                <p>{artForm.description}</p>
                <span className="explore-link">
                  Explore Collection
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <style jsx>{`
        .artforms-page {
          min-height: 100vh;
          background: var(--ivory);
        }

        .page-header {
          background: white;
          padding: 3rem 0;
          border-bottom: 1px solid var(--cream);
          text-align: center;
        }

        .page-header h1 {
          font-size: clamp(2rem, 4vw, 2.5rem);
          margin: 0 0 0.75rem;
        }

        .page-header p {
          font-size: 1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .artforms-list {
          background: white;
        }

        .artform-item {
          display: grid;
          gap: 2rem;
          padding: 2rem 0;
          border-bottom: 1px solid var(--cream);
          text-decoration: none;
        }

        .artform-item:last-child {
          border-bottom: none;
        }

        @media (min-width: 768px) {
          .artform-item {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            padding: 4rem 0;
            align-items: center;
          }

          .artform-item.reverse {
            direction: rtl;
          }

          .artform-item.reverse > * {
            direction: ltr;
          }
        }

        .artform-image {
          position: relative;
          aspect-ratio: 4 / 3;
          overflow: hidden;
        }

        .artform-image :global(img) {
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .artform-item:hover .artform-image :global(img) {
          transform: scale(1.05);
        }

        .artform-content {
          padding: 1rem 0;
        }

        .artform-origin {
          display: inline-block;
          font-size: 0.6875rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--terracotta);
          margin-bottom: 0.75rem;
        }

        .artform-content h2 {
          font-size: clamp(1.5rem, 3vw, 2rem);
          margin: 0 0 1rem;
          color: var(--deep-brown);
        }

        .artform-content p {
          font-size: 1rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .explore-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--natural-brown);
        }

        .artform-item:hover .explore-link {
          color: var(--terracotta);
        }

        .explore-link svg {
          transition: transform 0.2s ease;
        }

        .artform-item:hover .explore-link svg {
          transform: translateX(4px);
        }
      `}</style>
    </div>
  );
}
