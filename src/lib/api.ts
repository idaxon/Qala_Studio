// =========================================
// QALA - API Abstraction Layer
// Prepared for WooCommerce Integration
// =========================================

import {
    Artwork,
    ArtForm,
    IndianState,
    SelectedFilters,
    ArtworksResponse,
} from '@/types';

import {
    artworks as mockArtworks,
    artForms as mockArtForms,
    indianStates as mockStates,
    getArtworksByArtForm,
    getArtworksByState,
    getArtworkBySlug,
    getArtFormBySlug,
    getStateBySlug,
} from './mockData';

// Simulated API delay for development
const simulateDelay = (ms: number = 300) =>
    new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetch all artworks with optional filters
 * TODO: Connect to WooCommerce REST API
 */
export async function getArtworks(
    filters?: SelectedFilters,
    page: number = 1,
    perPage: number = 12
): Promise<ArtworksResponse> {
    await simulateDelay();

    let filtered = [...mockArtworks];

    if (filters) {
        if (filters.states.length > 0) {
            filtered = filtered.filter((a) =>
                filters.states.includes(a.state.slug)
            );
        }
        if (filters.artForms.length > 0) {
            filtered = filtered.filter((a) =>
                filters.artForms.includes(a.artForm.slug)
            );
        }
        if (filters.materials.length > 0) {
            filtered = filtered.filter((a) =>
                a.materials?.some((m) =>
                    filters.materials.some((fm) =>
                        m.toLowerCase().includes(fm.toLowerCase())
                    )
                )
            );
        }
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / perPage);
    const start = (page - 1) * perPage;
    const artworks = filtered.slice(start, start + perPage);

    return {
        artworks,
        total,
        page,
        totalPages,
    };
}

/**
 * Fetch a single artwork by ID or slug
 * TODO: Connect to WooCommerce REST API
 */
export async function getArtworkById(idOrSlug: string): Promise<Artwork | null> {
    await simulateDelay();

    await simulateDelay();

    const artwork = getArtworkBySlug(idOrSlug);
    return artwork || null;
}

/**
 * Fetch all art form categories
 * TODO: Connect to WooCommerce Categories API
 */
export async function getCategories(): Promise<ArtForm[]> {
    await simulateDelay();
    return mockArtForms;
}

/**
 * Fetch a single category by slug
 * TODO: Connect to WooCommerce Categories API
 */
export async function getCategoryBySlug(slug: string): Promise<ArtForm | null> {
    await simulateDelay();
    const category = getArtFormBySlug(slug);
    return category || null;
}

/**
 * Fetch artworks by category
 * TODO: Connect to WooCommerce Products API with category filter
 */
export async function getArtworksByCategory(
    categorySlug: string
): Promise<Artwork[]> {
    await simulateDelay();
    return getArtworksByArtForm(categorySlug);
}

/**
 * Fetch all states (taxonomy)
 * TODO: Connect to WooCommerce Product Attributes API
 */
export async function getStates(): Promise<IndianState[]> {
    await simulateDelay();
    return mockStates;
}

/**
 * Fetch a single state by slug
 * TODO: Connect to WooCommerce Product Attributes API
 */
export async function getStateBySlugApi(
    slug: string
): Promise<IndianState | null> {
    await simulateDelay();
    const state = getStateBySlug(slug);
    return state || null;
}

/**
 * Fetch artworks by state
 * TODO: Connect to WooCommerce Products API with state attribute filter
 */
export async function getArtworksByStateApi(
    stateSlug: string
): Promise<Artwork[]> {
    await simulateDelay();
    return getArtworksByState(stateSlug);
}

/**
 * Fetch featured artworks
 * TODO: Connect to WooCommerce Products API with featured filter
 */
export async function getFeaturedArtworks(): Promise<Artwork[]> {
    await simulateDelay();
    return mockArtworks.filter((a) => a.featured);
}

/**
 * Fetch related artworks
 * TODO: Connect to WooCommerce Related Products API
 */
export async function getRelatedArtworks(
    artworkId: string,
    limit: number = 4
): Promise<Artwork[]> {
    await simulateDelay();
    const artwork = mockArtworks.find((a) => a.id === artworkId || a.slug === artworkId);
    if (!artwork) return [];

    return mockArtworks
        .filter(
            (a) =>
                a.id !== artwork.id &&
                (a.artForm.slug === artwork.artForm.slug ||
                    a.state.slug === artwork.state.slug)
        )
        .slice(0, limit);
}

/**
 * Get available filter options
 * TODO: Connect to WooCommerce for dynamic counts
 */
export async function getFilterOptions(): Promise<{
    states: { value: string; label: string; count: number }[];
    artForms: { value: string; label: string; count: number }[];
    materials: { value: string; label: string; count: number }[];
}> {
    await simulateDelay();

    const states = mockStates.map((s) => ({
        value: s.slug,
        label: s.name,
        count: s.artworkCount || 0,
    }));

    const artForms = mockArtForms.map((a) => ({
        value: a.slug,
        label: a.name,
        count: a.artworkCount || 0,
    }));

    // Extract unique materials from artworks
    const materialsSet = new Map<string, number>();
    mockArtworks.forEach((artwork) => {
        artwork.materials?.forEach((material) => {
            const key = material.toLowerCase();
            materialsSet.set(key, (materialsSet.get(key) || 0) + 1);
        });
    });

    const materials = Array.from(materialsSet.entries()).map(([key, count]) => ({
        value: key,
        label: key.charAt(0).toUpperCase() + key.slice(1),
        count,
    }));

    return { states, artForms, materials };
}
