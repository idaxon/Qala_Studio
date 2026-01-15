'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Artwork } from '@/types';

interface ArtworkCardProps {
  artwork: Artwork;
  priority?: boolean;
  showArtForm?: boolean;
  showState?: boolean;
}

export default function ArtworkCard({
  artwork,
  priority = false,
  showArtForm = true,
  showState = false,
}: ArtworkCardProps) {
  const primaryImage = artwork.images[0];

  return (
    <Link href={`/artwork/${artwork.slug}`} className="artwork-card">
      <div className="card-image-wrapper">
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt || artwork.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="card-image"
        />
        <div className="card-overlay">
          <span className="view-text">View Artwork</span>
        </div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{artwork.title}</h3>
        <div className="card-meta">
          {showArtForm && (
            <span className="card-artform">{artwork.artForm.name}</span>
          )}
          {showArtForm && showState && <span className="meta-divider">·</span>}
          {showState && <span className="card-state">{artwork.state.name}</span>}
        </div>
        {artwork.artist && (
          <span className="card-artist">by {artwork.artist.name}</span>
        )}
      </div>

      <style jsx>{`
        .artwork-card {
          display: block;
          text-decoration: none;
          transition: transform 0.3s ease;
        }

        .artwork-card:hover {
          transform: translateY(-4px);
        }

        .card-image-wrapper {
          position: relative;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          background: var(--cream);
          margin-bottom: 1rem;
        }

        .artwork-card :global(.card-image) {
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .artwork-card:hover :global(.card-image) {
          transform: scale(1.05);
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: rgba(61, 50, 41, 0);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: all 0.3s ease;
        }

        .artwork-card:hover .card-overlay {
          background: rgba(61, 50, 41, 0.3);
          opacity: 1;
        }

        .view-text {
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: white;
          padding: 0.625rem 1.25rem;
          border: 1px solid white;
          transform: translateY(10px);
          transition: transform 0.3s ease;
        }

        .artwork-card:hover .view-text {
          transform: translateY(0);
        }

        .card-content {
          padding: 0 0.25rem;
        }

        .card-title {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          font-weight: 500;
          color: var(--deep-brown);
          margin: 0 0 0.375rem;
          line-height: 1.3;
        }

        .card-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }

        .card-artform,
        .card-state {
          font-size: 0.75rem;
          color: var(--terracotta);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .meta-divider {
          color: var(--text-muted);
        }

        .card-artist {
          font-size: 0.8125rem;
          color: var(--text-muted);
          font-style: italic;
        }
      `}</style>
    </Link>
  );
}
