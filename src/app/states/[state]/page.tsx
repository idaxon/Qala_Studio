import { notFound } from 'next/navigation';
import { getStateBySlug, getArtworksByState, indianStates, artForms } from '@/lib/mockData';
import StateDiscoveryPage from '@/components/pages/StateDiscoveryPage';

interface StatePageProps {
    params: Promise<{ state: string }>;
}

export function generateStaticParams() {
    return indianStates.map((state) => ({
        state: state.slug,
    }));
}

export async function generateMetadata({ params }: StatePageProps) {
    const { state: stateSlug } = await params;
    const state = getStateBySlug(stateSlug);

    if (!state) {
        return {
            title: 'State Not Found | Qala',
        };
    }

    return {
        title: `Art from ${state.name} | Qala`,
        description: state.description,
    };
}

export default async function StateRoute({ params }: StatePageProps) {
    const { state: stateSlug } = await params;
    const state = getStateBySlug(stateSlug);

    if (!state) {
        notFound();
    }

    const artworks = getArtworksByState(stateSlug);
    const stateArtForms = artForms.filter(
        (af) => af.origin?.toLowerCase().replace(' ', '-') === stateSlug
    );

    return (
        <StateDiscoveryPage
            state={state}
            artworks={artworks}
            artForms={stateArtForms}
        />
    );
}
