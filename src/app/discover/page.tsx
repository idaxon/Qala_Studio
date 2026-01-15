'use client';

import { useState, useEffect } from 'react';
import { artworks as allArtworks } from '@/lib/mockData';
import { getFilterOptions } from '@/lib/api';
import { SelectedFilters, FilterOption } from '@/types';
import ArtworkGrid from '@/components/artwork/ArtworkGrid';
import FiltersPanel from '@/components/filters/FiltersPanel';



export default function DiscoverPage() {
    const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
        states: [],
        artForms: [],
        materials: [],
    });
    const [filterOptions, setFilterOptions] = useState<{
        states: FilterOption[];
        artForms: FilterOption[];
        materials: FilterOption[];
    }>({
        states: [],
        artForms: [],
        materials: [],
    });
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [artworks, setArtworks] = useState(allArtworks); // Initialize with mock, update with API
    const [isLoading, setIsLoading] = useState(true);

    // ... (imports)

    // ... (inside component)
    useEffect(() => {
        Promise.all([
            getFilterOptions(),
            import('@/lib/api').then(mod => mod.getArtworks(undefined, 1, 100))
        ]).then(([options, artworksRes]) => {
            setFilterOptions(options);
            if (artworksRes.artworks.length > 0) {
                setArtworks(artworksRes.artworks);
            }
            setIsLoading(false);
        });
    }, []);

    // Filter artworks based on selected filters
    const filteredArtworks = artworks.filter((artwork) => {
        const matchesState =
            selectedFilters.states.length === 0 ||
            selectedFilters.states.includes(artwork.state.slug);
        const matchesArtForm =
            selectedFilters.artForms.length === 0 ||
            selectedFilters.artForms.includes(artwork.artForm.slug);
        const matchesMaterial =
            selectedFilters.materials.length === 0 ||
            artwork.materials?.some((m) =>
                selectedFilters.materials.some((fm) =>
                    m.toLowerCase().includes(fm.toLowerCase())
                )
            );

        return matchesState && matchesArtForm && matchesMaterial;
    });

    const totalActive =
        selectedFilters.states.length +
        selectedFilters.artForms.length +
        selectedFilters.materials.length;

    return (
        <div className="discover-page">
            <div className="page-header">
                <div className="container">
                    <h1>Discover</h1>
                    <p>
                        Explore our curated collection of Indian artisan masterpieces.
                        Each piece tells a story of heritage, skill, and cultural identity.
                    </p>
                </div>
            </div>

            <div className="discover-content container">
                <div className="discover-layout">
                    <FiltersPanel
                        states={filterOptions.states}
                        artForms={filterOptions.artForms}
                        materials={filterOptions.materials}
                        selectedFilters={selectedFilters}
                        onFilterChange={setSelectedFilters}
                        isOpen={isFilterOpen}
                        onToggle={() => setIsFilterOpen(!isFilterOpen)}
                    />

                    <div className="discover-main">
                        <div className="results-header">
                            <span className="results-count">
                                {filteredArtworks.length}{' '}
                                {filteredArtworks.length === 1 ? 'artwork' : 'artworks'}
                                {totalActive > 0 && ` (${totalActive} filters applied)`}
                            </span>
                        </div>

                        <ArtworkGrid
                            artworks={filteredArtworks}
                            showArtForm={true}
                            showState={true}
                        />
                    </div>
                </div>
            </div>

            <style jsx>{`
        .discover-page {
          min-height: 100vh;
          background: var(--ivory);
        }

        .page-header {
          background: white;
          padding: 3rem 0;
          border-bottom: 1px solid var(--cream);
        }

        .page-header h1 {
          font-size: clamp(2rem, 4vw, 2.5rem);
          margin: 0 0 0.75rem;
        }

        .page-header p {
          font-size: 1rem;
          max-width: 600px;
          margin: 0;
        }

        .discover-content {
          padding-top: 2rem;
          padding-bottom: 4rem;
        }

        .discover-layout {
          display: flex;
          gap: 2rem;
        }

        .discover-main {
          flex: 1;
          min-width: 0;
        }

        .results-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--cream);
        }

        .results-count {
          font-size: 0.875rem;
          color: var(--text-muted);
        }
      `}</style>
        </div>
    );
}
