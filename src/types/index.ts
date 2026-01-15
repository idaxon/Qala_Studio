// =========================================
// QALA - TypeScript Type Definitions
// WooCommerce-Ready Data Structures
// =========================================

// Core Artwork/Product Type
export interface Artwork {
    id: string;
    slug: string;
    title: string;
    description: string;
    story?: string; // Cultural backstory
    images: ArtworkImage[];
    artForm: ArtForm;
    state: IndianState;
    materials?: string[];
    dimensions?: {
        width?: number;
        height?: number;
        unit: 'cm' | 'inch';
    };
    artist?: Artist;
    featured?: boolean;
    createdAt?: string;
    price?: number;
    stockStatus?: string;
    checkoutUrl?: string; // Permalink or Add to Cart URL
    year?: number;
}

export interface ArtworkImage {
    id: string;
    src: string;
    alt: string;
    width?: number;
    height?: number;
}

// Art Form (Category in WooCommerce)
export interface ArtForm {
    id: string;
    slug: string;
    name: string;
    description?: string;
    origin?: string; // State of origin
    history?: string;
    image?: string;
    artworkCount?: number;
}

// Indian State (Taxonomy in WooCommerce)
export interface IndianState {
    id: string;
    slug: string;
    name: string;
    description?: string;
    image?: string;
    artForms?: ArtForm[];
    artworkCount?: number;
    region?: string;
}

// Artist Information
export interface Artist {
    id: string;
    name: string;
    bio?: string;
    image?: string;
    state?: string;
    artForm?: string;
}

// Filter Types
export interface FilterOption {
    value: string;
    label: string;
    count?: number;
}

export interface SelectedFilters {
    states: string[];
    artForms: string[];
    materials: string[];
}

// API Response Types (matching WooCommerce structure)
export interface ArtworksResponse {
    artworks: Artwork[];
    total: number;
    page: number;
    totalPages: number;
}

export interface CategoriesResponse {
    categories: ArtForm[];
}

export interface StatesResponse {
    states: IndianState[];
}

// Navigation Types
export interface NavItem {
    label: string;
    href: string;
    children?: NavItem[];
}

// Page Props Types
export interface CategoryPageProps {
    category: ArtForm;
    artworks: Artwork[];
}

export interface StatePageProps {
    state: IndianState;
    artworks: Artwork[];
    artForms: ArtForm[];
}

export interface ArtworkDetailProps {
    artwork: Artwork;
    relatedArtworks?: Artwork[];
}
