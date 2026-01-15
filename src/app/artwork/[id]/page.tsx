import { notFound } from 'next/navigation';
import { getArtworkById, getRelatedArtworks } from '@/lib/api'; // Use API layer
import { artworks } from '@/lib/mockData'; // Keep for static params fallback
import ArtworkDetail from '@/components/artwork/ArtworkDetail';

interface ArtworkPageProps {
    params: Promise<{ id: string }>;
}

export function generateStaticParams() {
    return artworks.map((artwork) => ({
        id: artwork.slug,
    }));
}

export async function generateMetadata({ params }: ArtworkPageProps) {
    const { id } = await params;
    const artwork = await getArtworkById(id);

    if (!artwork) {
        return {
            title: 'Artwork Not Found | Qala',
        };
    }

    return {
        title: `${artwork.title} | ${artwork.artForm.name} | Qala`,
        description: artwork.description,
        openGraph: {
            title: artwork.title,
            description: artwork.description,
            images: artwork.images.map((img) => ({
                url: img.src,
                alt: img.alt,
            })),
        },
    };
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
    const { id } = await params;
    const artwork = await getArtworkById(id);

    if (!artwork) {
        notFound();
    }

    const relatedArtworks = await getRelatedArtworks(id, 4);

    return <ArtworkDetail artwork={artwork} relatedArtworks={relatedArtworks} />;
}
