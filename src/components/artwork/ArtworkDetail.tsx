'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Artwork } from '@/types';

interface ArtworkDetailProps {
  artwork: Artwork;
  relatedArtworks?: Artwork[];
}

export default function ArtworkDetail({
  artwork,
  relatedArtworks = [],
}: ArtworkDetailProps) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <article className="artwork-detail">
      {/* Image Gallery Section */}
      <section className="gallery-section">
        <div className="main-image-wrapper">
          <Image
            src={artwork.images[activeImage].src}
            alt={artwork.images[activeImage].alt || artwork.title}
            fill
            priority
            className="main-image"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </div>

        {artwork.images.length > 1 && (
          <div className="thumbnail-row">
            {artwork.images.map((image, index) => (
              <button
                key={image.id}
                className={`thumbnail ${index === activeImage ? 'active' : ''}`}
                onClick={() => setActiveImage(index)}
              >
                <Image
                  src={image.src}
                  alt={`View ${index + 1}`}
                  fill
                  sizes="100px"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Content Section */}
      <section className="content-section">
        <div className="content-inner">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <Link href="/discover">Discover</Link>
            <span>/</span>
            <Link href={`/discover/${artwork.artForm.slug}`}>
              {artwork.artForm.name}
            </Link>
          </nav>

          {/* Title Block */}
          <header className="title-block">
            <h1>{artwork.title}</h1>
            <div className="meta-tags">
              <Link
                href={`/discover/${artwork.artForm.slug}`}
                className="meta-tag"
              >
                {artwork.artForm.name}
              </Link>
              <Link href={`/states/${artwork.state.slug}`} className="meta-tag">
                {artwork.state.name}
              </Link>
            </div>
          </header>

          {/* Artist */}
          {artwork.artist && (
            <div className="artist-block">
              <span className="label">Artisan</span>
              <p className="artist-name">{artwork.artist.name}</p>
              {artwork.artist.bio && (
                <p className="artist-bio">{artwork.artist.bio}</p>
              )}
            </div>
          )}

          {/* Description */}
          <div className="description-block">
            <p>{artwork.description}</p>
          </div>

          {/* Story */}
          {artwork.story && (
            <div className="story-block">
              <h2>The Story</h2>
              <p>{artwork.story}</p>
            </div>
          )}

          {/* Details */}
          <div className="details-block">
            <h3>Details</h3>
            <dl className="details-list">
              {artwork.dimensions && (
                <>
                  <dt>Dimensions</dt>
                  <dd>
                    {artwork.dimensions.width} × {artwork.dimensions.height}{' '}
                    {artwork.dimensions.unit}
                  </dd>
                </>
              )}
              {artwork.materials && artwork.materials.length > 0 && (
                <>
                  <dt>Materials</dt>
                  <dd>{artwork.materials.join(', ')}</dd>
                </>
              )}
              <dt>Art Form</dt>
              <dd>{artwork.artForm.name}</dd>
              <dt>Origin</dt>
              <dd>{artwork.state.name}</dd>
            </dl>
          </div>

          {/* Enquire CTA / Buy Now */}
          <div className="enquire-block">
            {artwork.price && artwork.price > 0 && (
              <div className="price-display">
                <span className="currency">₹</span>
                <span className="amount">{artwork.price.toLocaleString('en-IN')}</span>
              </div>
            )}

            {artwork.checkoutUrl ? (
              <a href={artwork.checkoutUrl} className="btn-enquire btn-buy">
                Buy Now
              </a>
            ) : (
              <Link href={`/enquire?artwork=${artwork.slug}`} className="btn-enquire">
                Enquire About This Piece
              </Link>
            )}

            <p className="enquire-note">
              {artwork.checkoutUrl
                ? "Secure checkout via WooCommerce"
                : "Each artwork is unique. Our team will respond within 24 hours."}
            </p>
          </div>
        </div>
      </section>

      {/* Related Artworks */}
      {relatedArtworks.length > 0 && (
        <section className="related-section">
          <h2>You May Also Like</h2>
          <div className="related-grid">
            {relatedArtworks.slice(0, 4).map((related) => (
              <Link
                key={related.id}
                href={`/artwork/${related.slug}`}
                className="related-item"
              >
                <div className="related-image">
                  <Image
                    src={related.images[0].src}
                    alt={related.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <h4>{related.title}</h4>
                <span>{related.artForm.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <style jsx>{`
        .artwork-detail {
          min-height: 100vh;
          padding-top: 100px; /* Prevent navbar overlap */
        }

        .gallery-section {
          position: relative;
        }

        .main-image-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 1;
          background: var(--cream);
        }

        @media (min-width: 1024px) {
          .artwork-detail {
            display: grid;
            grid-template-columns: 1fr 500px;
            grid-template-rows: auto auto;
          }

          .gallery-section {
            position: sticky;
            top: 80px;
            height: calc(100vh - 80px);
            display: flex;
            flex-direction: column;
          }

          .main-image-wrapper {
            flex: 1;
            aspect-ratio: auto;
          }

          .related-section {
            grid-column: 1 / -1;
          }
        }

        @media (min-width: 1280px) {
          .artwork-detail {
            grid-template-columns: 1fr 550px;
          }
        }

        .artwork-detail :global(.main-image) {
          object-fit: contain;
        }

        .thumbnail-row {
          display: flex;
          gap: 0.75rem;
          padding: 1rem;
          background: var(--ivory);
          overflow-x: auto;
        }

        .thumbnail {
          position: relative;
          width: 70px;
          height: 70px;
          flex-shrink: 0;
          border: 2px solid transparent;
          background: var(--cream);
          cursor: pointer;
          transition: border-color 0.2s ease;
        }

        .thumbnail.active {
          border-color: var(--terracotta);
        }

        .thumbnail :global(img) {
          object-fit: cover;
        }

        .content-section {
          background: white;
        }

        .content-inner {
          padding: clamp(2rem, 5vw, 3rem);
          max-width: 550px;
        }

        @media (min-width: 1024px) {
          .content-inner {
            padding: 3rem;
          }
        }

        .breadcrumb {
          display: flex;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 2rem;
        }

        .breadcrumb a:hover {
          color: var(--terracotta);
        }

        .title-block {
          margin-bottom: 2rem;
        }

        .title-block h1 {
          font-size: clamp(1.75rem, 3vw, 2.25rem);
          margin-bottom: 1rem;
        }

        .meta-tags {
          display: flex;
          gap: 0.75rem;
        }

        .meta-tag {
          font-size: 0.75rem;
          color: var(--terracotta);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.375rem 0.75rem;
          border: 1px solid var(--terracotta);
          transition: all 0.2s ease;
        }

        .meta-tag:hover {
          background: var(--terracotta);
          color: white;
        }

        .artist-block {
          padding: 1.5rem 0;
          border-top: 1px solid var(--cream);
          border-bottom: 1px solid var(--cream);
          margin-bottom: 2rem;
        }

        .label {
          font-size: 0.6875rem;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .artist-name {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          color: var(--deep-brown);
          margin: 0.375rem 0;
        }

        .artist-bio {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .description-block {
          margin-bottom: 2rem;
        }

        .description-block p {
          font-size: 1rem;
          line-height: 1.8;
        }

        .story-block {
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: var(--ivory);
          border-left: 3px solid var(--terracotta);
        }

        .story-block h2 {
          font-size: 0.75rem;
          font-family: var(--font-body);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--terracotta);
          margin-bottom: 0.75rem;
        }

        .story-block p {
          font-size: 0.9375rem;
          font-style: italic;
          line-height: 1.7;
        }

        .details-block {
          margin-bottom: 2.5rem;
        }

        .details-block h3 {
          font-size: 0.75rem;
          font-family: var(--font-body);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .details-list {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.75rem 1.5rem;
        }

        .details-list dt {
          font-size: 0.8125rem;
          color: var(--text-muted);
        }

        .details-list dd {
          font-size: 0.8125rem;
          color: var(--deep-brown);
          margin: 0;
        }

        .enquire-block {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid var(--cream);
        }

        .btn-enquire {
          display: inline-block;
          width: 100%;
          padding: 1rem 2rem;
          background: var(--terracotta);
          color: white;
          font-size: 0.875rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .btn-enquire:hover {
          background: var(--muted-rust);
          color: white;
        }

        .enquire-note {
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-top: 1rem;
        }

        .related-section {
          padding: clamp(3rem, 6vw, 5rem) clamp(1rem, 4vw, 2rem);
          background: var(--ivory);
        }

        .related-section h2 {
          font-size: 1.25rem;
          text-align: center;
          margin-bottom: 2rem;
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        @media (min-width: 768px) {
          .related-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .related-item {
          text-decoration: none;
        }

        .related-image {
          position: relative;
          aspect-ratio: 1;
          margin-bottom: 0.75rem;
          background: var(--cream);
          overflow: hidden;
        }

        .related-image :global(img) {
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .related-item:hover .related-image :global(img) {
          transform: scale(1.05);
        }

        .related-item h4 {
          font-family: var(--font-heading);
          font-size: 0.9375rem;
          color: var(--deep-brown);
          margin: 0 0 0.25rem;
        }

        .related-item span {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .price-display {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--deep-brown);
          margin-bottom: 1rem;
          display: flex;
          justify-content: center;
          gap: 0.25rem;
        }

        .btn-buy {
            text-decoration: none;
            background: #2a2a2a; /* Darker for buy button */
        }
        .btn-buy:hover {
            background: #000;
        }
      `}</style>
    </article>
  );
}
