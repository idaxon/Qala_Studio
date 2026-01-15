'use client';

import { Artwork } from '@/types';
import ArtworkCard from './ArtworkCard';

interface ArtworkGridProps {
  artworks: Artwork[];
  columns?: 2 | 3 | 4;
  showArtForm?: boolean;
  showState?: boolean;
}

export default function ArtworkGrid({
  artworks,
  columns = 3,
  showArtForm = true,
  showState = false,
}: ArtworkGridProps) {
  if (artworks.length === 0) {
    return (
      <div className="empty-state">
        <p>No artworks found</p>
        <span>Try adjusting your filters to discover more pieces</span>
        <style jsx>{`
          .empty-state {
            text-align: center;
            padding: 4rem 2rem;
          }
          .empty-state p {
            font-family: var(--font-heading);
            font-size: 1.5rem;
            color: var(--deep-brown);
            margin-bottom: 0.5rem;
          }
          .empty-state span {
            color: var(--text-muted);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className={`artwork-grid columns-${columns}`}>
      {artworks.map((artwork, index) => (
        <ArtworkCard
          key={artwork.id}
          artwork={artwork}
          priority={index < 3}
          showArtForm={showArtForm}
          showState={showState}
        />
      ))}

      <style jsx>{`
        .artwork-grid {
          display: grid;
          gap: clamp(1.5rem, 3vw, 2.5rem);
        }

        .columns-2 {
          grid-template-columns: repeat(1, 1fr);
        }

        .columns-3 {
          grid-template-columns: repeat(1, 1fr);
        }

        .columns-4 {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 640px) {
          .columns-2 {
            grid-template-columns: repeat(2, 1fr);
          }

          .columns-3 {
            grid-template-columns: repeat(2, 1fr);
          }

          .columns-4 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .columns-3 {
            grid-template-columns: repeat(3, 1fr);
          }

          .columns-4 {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
