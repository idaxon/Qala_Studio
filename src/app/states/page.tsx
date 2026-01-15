'use client';

import Link from 'next/link';
import { indianStates } from '@/lib/mockData';

export default function StatesPage() {
  return (
    <div className="states-page">
      <div className="page-header">
        <div className="container">
          <h1>Explore by State</h1>
          <p>
            India&apos;s artistic heritage is as diverse as its geography. Each state
            nurtures unique art forms, techniques, and traditions shaped by local
            culture, history, and environment.
          </p>
        </div>
      </div>

      <section className="states-grid-section section">
        <div className="container">
          <div className="states-grid">
            {indianStates.map((state) => (
              <Link
                key={state.id}
                href={`/states/${state.slug}`}
                className="state-card"
              >
                <div className="state-content">
                  <h2>{state.name}</h2>
                  <p>{state.description}</p>
                  <span className="state-count">
                    {state.artworkCount} artworks
                  </span>
                </div>
                <div className="state-arrow">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .states-page {
          min-height: 100vh;
          background: var(--ivory);
        }

        .page-header {
          background: var(--deep-brown);
          padding: 4rem 0;
          text-align: center;
        }

        .page-header h1 {
          font-size: clamp(2rem, 4vw, 2.5rem);
          color: var(--ivory);
          margin: 0 0 1rem;
        }

        .page-header p {
          font-size: 1rem;
          color: var(--cream);
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .states-grid-section {
          background: white;
        }

        .states-grid {
          display: grid;
          gap: 1px;
          background: var(--cream);
        }

        @media (min-width: 768px) {
          .states-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .state-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem;
          background: white;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .state-card:hover {
          background: var(--ivory);
        }

        .state-content h2 {
          font-size: 1.5rem;
          color: var(--deep-brown);
          margin: 0 0 0.75rem;
        }

        .state-content p {
          font-size: 0.875rem;
          line-height: 1.6;
          margin: 0 0 0.75rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .state-count {
          font-size: 0.75rem;
          color: var(--terracotta);
          letter-spacing: 0.05em;
        }

        .state-arrow {
          color: var(--natural-brown);
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.3s ease;
        }

        .state-card:hover .state-arrow {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </div>
  );
}
