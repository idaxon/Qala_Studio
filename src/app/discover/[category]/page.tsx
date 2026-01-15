import { notFound } from 'next/navigation';
import { getArtFormBySlug, getArtworksByArtForm, artForms } from '@/lib/mockData';
import CategoryPage from '@/components/pages/CategoryPage';

interface CategoryPageProps {
    params: Promise<{ category: string }>;
}

export function generateStaticParams() {
    return artForms.map((artForm) => ({
        category: artForm.slug,
    }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
    const { category } = await params;
    const artForm = getArtFormBySlug(category);

    if (!artForm) {
        return {
            title: 'Category Not Found | Qala',
        };
    }

    return {
        title: `${artForm.name} Art | Qala`,
        description: artForm.description,
    };
}

export default async function CategoryRoute({ params }: CategoryPageProps) {
    const { category } = await params;
    const artForm = getArtFormBySlug(category);


    if (!artForm) {
        notFound();
    }

    const artworks = getArtworksByArtForm(category);

    return <CategoryPage category={artForm} artworks={artworks} />;
}
