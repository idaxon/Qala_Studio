// =========================================
// QALA - Mock Data for Development
// Sample Indian Artworks and Categories
// Using Real Indian Art Images
// =========================================

import { Artwork, ArtForm, IndianState, Artist } from '@/types';

// Real Indian Art Image URLs from Wikimedia Commons and other sources
const IMAGES = {
    // Madhubani Art
    madhubani1: 'https://travelarty.com/cdn/shop/files/Rangoli_-_Madhubani_Art_IMG1_5f61659f-3a71-4d26-9d7a-dd3267acb864.jpg?v=1756903775', // Tree of Life style
    madhubani2: 'https://www.memeraki.com/cdn/shop/files/Kohbar-The-wedding-Madhubani-by-Priti-Karn-1.jpg?v=1726334328', // Kohbar
    madhubani3: 'https://www.memeraki.com/cdn/shop/files/Kohbar-The-wedding-Madhubani-by-Priti-Karn-1.jpg?v=1726334328',

    // Warli Art
    warli1: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Tarpa_dance.jpg', // Tarpa Dance
    warli2: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Warli_painting_2.jpg/800px-Warli_painting_2.jpg',
    warli3: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Warli_Art.jpg/800px-Warli_Art.jpg',

    // Pattachitra Art
    pattachitra1: 'https://m.media-amazon.com/images/I/91tBSjFK5AL._AC_UF894,1000_QL80_.jpg', // Lord Jagannath
    pattachitra2: 'https://img.rooftopapp.com/cms/Rooftop_Blog_Thumbnail_2_24f3f6d9a1.png', // Mythical
    pattachitra3: 'https://sarmaya.in/museum/wp-content/uploads/2020/08/2016.39.1-1024x801.jpg',

    // Kalamkari Art
    kalamkari1: 'https://cdn.shopify.com/s/files/1/1194/1498/files/blog3_5d9f8478-c163-4460-9c33-022736f79b31_480x480.webp?v=1706791051', // Ramayana
    kalamkari2: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Kalamkari_Art_Srikalahasti.jpg/800px-Kalamkari_Art_Srikalahasti.jpg',

    // Gond Art
    gond1: 'https://cdn.exoticindia.com/images/products/original/paintings-2019/ddh527_a01.webp', // Peacock style
    gond2: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Gond_painting_MP.jpg/800px-Gond_painting_MP.jpg',

    // Phad Art
    phad1: 'https://i0.wp.com/artshaili.com/wp-content/uploads/2024/02/Folk-dance-Phad-Painting-Indian-Miniature-Art.webp?fit=2192%2C2560&ssl=1',
    phad2: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Phad_scroll_painting.jpg/800px-Phad_scroll_painting.jpg',

    // Hero/General
    heroImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Madhubani_art.jpg/1920px-Madhubani_art.jpg',
};

// Artists
export const artists: Artist[] = [
    {
        id: 'artist-1',
        name: 'Sita Devi',
        bio: 'A legendary Madhubani artist from Mithila, Bihar, who brought the art form to global recognition. Known for her intricate "Bharni" style paintings.',
        state: 'Bihar',
        artForm: 'Madhubani',
    },
    {
        id: 'artist-2',
        name: 'Jivya Soma Mashe',
        bio: 'The father of modern Warli art. He took the temporary wall art of the Warli tribe to canvas, making it a globally recognized art form.',
        state: 'Maharashtra',
        artForm: 'Warli',
    },
    {
        id: 'artist-3',
        name: 'Raghunath Mohapatra',
        bio: 'A Padma Vibhushan awardee and master sculptor/painter from Odisha, known for preserving the ancient traditions of Pattachitra and stone carving.',
        state: 'Odisha',
        artForm: 'Pattachitra',
    },
];

// Art Forms (Categories)
export const artForms: ArtForm[] = [
    {
        id: 'madhubani',
        slug: 'madhubani',
        name: 'Madhubani',
        description: 'Intricate folk art from Mithila, Bihar, characterized by complex geometrical patterns and vibrant colors.',
        origin: 'Bihar',
        history: 'Dating back to the time of the Ramayana, Madhubani painting originated as a form of wall art practiced by women of the Mithila region. The art form gained worldwide recognition after a major drought in 1934 when British colonial officer William G. Archer noticed these paintings while inspecting earthquake damage.',
        image: IMAGES.madhubani1,
        artworkCount: 24,
    },
    {
        id: 'warli',
        slug: 'warli',
        name: 'Warli',
        description: 'Tribal art from Maharashtra using geometric shapes to depict daily life and nature.',
        origin: 'Maharashtra',
        history: 'Dating back to 2500 BCE, Warli art uses a simple vocabulary of geometric shapes.',
        image: IMAGES.warli1,
        artworkCount: 18,
    },
    {
        id: 'pattachitra',
        slug: 'pattachitra',
        name: 'Pattachitra',
        description: 'Cloth-based scroll painting from Odisha known for intricate details and mythological narratives.',
        origin: 'Odisha',
        history: 'One of the oldest and most popular art forms of Odisha, dating back to the 5th century BC.',
        image: IMAGES.pattachitra1,
        artworkCount: 21,
    },
    {
        id: 'kalamkari',
        slug: 'kalamkari',
        name: 'Kalamkari',
        description: 'Ancient art of hand-painting or block-printing on cotton fabric using natural dyes.',
        origin: 'Andhra Pradesh',
        history: 'Derived from the words "Kalam" (pen) and "Kari" (craftsmanship), this art flourished under the Golconda Sultanate.',
        image: IMAGES.kalamkari1,
        artworkCount: 15,
    },
    {
        id: 'gond',
        slug: 'gond',
        name: 'Gond Art',
        description: 'Vibrant imaginative art from the Gond tribe of Madhya Pradesh, celebrating nature and folklore.',
        origin: 'Madhya Pradesh',
        history: 'Practiced by the Gond tribe for centuries to decorate their house walls and floors.',
        image: IMAGES.gond1,
        artworkCount: 12,
    },
    {
        id: 'phad',
        slug: 'phad',
        name: 'Phad',
        description: 'Religious scroll painting and folk painting from Rajasthan.',
        origin: 'Rajasthan',
        history: 'Traditionally used to narrate the stories of folk deities like Pabuji and Devnarayan.',
        image: IMAGES.phad1,
        artworkCount: 9,
    },
];

// Indian States (Moved before artworks to fix ReferenceError)
export const indianStates: IndianState[] = [
    {
        id: 'bihar',
        slug: 'bihar',
        name: 'Bihar',
        description: 'The land of ancient wisdom, Bihar is home to the mesmerizing Madhubani art and Sikki grass craft. The state\'s artistic traditions reflect its deep spiritual heritage.',
        image: IMAGES.madhubani1,
        artForms: [artForms[0]],
        artworkCount: 24,
        region: 'East India',
    },
    {
        id: 'maharashtra',
        slug: 'maharashtra',
        name: 'Maharashtra',
        description: 'From the tribal Warli paintings to the intricate Paithani sarees, Maharashtra preserves diverse artistic traditions spanning millennia.',
        image: IMAGES.warli1,
        artForms: [artForms[1]],
        artworkCount: 18,
        region: 'West India',
    },
    {
        id: 'odisha',
        slug: 'odisha',
        name: 'Odisha',
        description: 'A treasure trove of ancient arts, Odisha is renowned for Pattachitra paintings, stone carvings of Konark, and exquisite Sambalpuri textiles.',
        image: IMAGES.pattachitra1,
        artForms: [artForms[2]],
        artworkCount: 21,
        region: 'East India',
    },
    {
        id: 'andhra-pradesh',
        slug: 'andhra-pradesh',
        name: 'Andhra Pradesh',
        description: 'The state of Kalamkari and Kondapalli toys, where ancient textile traditions meet colorful wooden crafts.',
        image: IMAGES.kalamkari1,
        artForms: [artForms[3]],
        artworkCount: 15,
        region: 'South India',
    },
    {
        id: 'madhya-pradesh',
        slug: 'madhya-pradesh',
        name: 'Madhya Pradesh',
        description: 'The heart of India, home to the vibrant Gond tribal art and the delicate Chanderi weaving tradition.',
        image: IMAGES.gond1,
        artForms: [artForms[4]],
        artworkCount: 16,
        region: 'Central India',
    },
    {
        id: 'rajasthan',
        slug: 'rajasthan',
        name: 'Rajasthan',
        description: 'A living museum of Indian craftsmanship, from Phad paintings and blue pottery to miniature paintings and block printing.',
        image: IMAGES.phad1,
        artForms: [artForms[5]],
        artworkCount: 12,
        region: 'North India',
    },
];

// Artworks
export const artworks: Artwork[] = [
    {
        id: 'artwork-1',
        slug: 'tree-of-life-madhubani',
        title: 'Tree of Life',
        description: 'A masterpiece by Sita Devi depicting the sacred Tree of Life, symbolizing the connection between all living things. The intricate branches are filled with birds and flowers, painted in the traditional Bharni style.',
        story: 'The Tree of Life is a central motif in Madhubani art, representing fertility, growth, and the eternal cycle of life and death.',
        images: [
            {
                id: 'img-1',
                src: IMAGES.madhubani1,
                alt: 'Tree of Life Madhubani Painting',
            },
        ],
        artForm: artForms[0],
        state: indianStates[0],
        materials: ['Natural dyes', 'Handmade paper'],
        dimensions: { width: 60, height: 90, unit: 'cm' },
        artist: artists[0],
        featured: true,
        price: 12500,
        year: 2023,
    },
    {
        id: 'artwork-2',
        slug: 'kohbar-wedding-mural',
        title: 'Kohbar - The Wedding Chamber',
        description: 'A traditional Kohbar painting used to decorate the wedding chamber. It features symbols of love, prosperity, and fertility, including the lotus, bamboo, and fish.',
        story: 'Kohbar paintings are considered auspicious and are essential for a newlywed couple\'s prosperity in Mithila culture.',
        images: [
            {
                id: 'img-2',
                src: IMAGES.madhubani2,
                alt: 'Kohbar Wedding Mural',
            },
        ],
        artForm: artForms[0],
        state: indianStates[0],
        materials: ['Natural pigments', 'Cotton canvas'],
        dimensions: { width: 75, height: 100, unit: 'cm' },
        artist: artists[0],
        featured: true,
        price: 15000,
        year: 2023,
    },
    {
        id: 'artwork-3',
        slug: 'tarpa-dance-celebration',
        title: 'Tarpa Dance Celebration',
        description: 'A vibrant depiction of the Tarpa dance, where villagers circle the Tarpa player. The spiral formation symbolizes the circle of life, with no beginning and no end.',
        story: 'The Tarpa dance is performed during the harvest season and is a celebration of community spirit and joy.',
        images: [
            {
                id: 'img-3',
                src: IMAGES.warli1,
                alt: 'Tarpa Dance Warli Art',
            },
        ],
        artForm: artForms[1],
        state: indianStates[1],
        materials: ['Rice paste', 'Cow dung base', 'Bamboo stick'],
        dimensions: { width: 90, height: 60, unit: 'cm' },
        artist: artists[1],
        featured: true,
        price: 8500,
        year: 2023,
    },
    {
        id: 'artwork-4',
        slug: 'lord-jagannath-trinity',
        title: 'Lord Jagannath Trinity',
        description: 'A divine representation of Lord Jagannath, Balabhadra, and Subhadra in the classic Pattachitra style. The painting features intricate floral borders and vibrant natural colors.',
        story: 'Pattachitra art is intrinsically linked to the Jagannath cult and is used in the rituals of the Puri temple.',
        images: [
            {
                id: 'img-4',
                src: IMAGES.pattachitra1,
                alt: 'Lord Jagannath Pattachitra',
            },
        ],
        artForm: artForms[2],
        state: indianStates[2],
        materials: ['Natural stone colors', 'Treated cloth'],
        dimensions: { width: 45, height: 60, unit: 'cm' },
        artist: artists[2],
        featured: true,
        price: 18000,
        year: 2023,
    },
    {
        id: 'artwork-5',
        slug: 'mythical-creatures-scroll',
        title: 'Mythical Creatures',
        description: 'An imaginative composition featuring mythical beasts and motifs from Odia folklore. The fine brushwork and detailed patterns are characteristic of master craftsmanship.',
        story: 'Beyond religious themes, Pattachitra also explores the fantastical world of local myths and legends.',
        images: [
            {
                id: 'img-5',
                src: IMAGES.pattachitra2,
                alt: 'Mythical Creatures Pattachitra',
            },
        ],
        artForm: artForms[2],
        state: indianStates[2],
        materials: ['Coconut shell black', 'Hingula red'],
        dimensions: { width: 30, height: 180, unit: 'cm' },
        artist: artists[2],
        featured: true,
        price: 14500,
        year: 2023,
    },
    {
        id: 'artwork-6',
        slug: 'ramayana-narrative-panel',
        title: 'Ramayana Narrative Panel',
        description: 'A sprawling narrative panel depicting key scenes from the Ramayana. Created using the Srikalahasti style of Kalamkari, entirely hand-painted with a bamboo pen (kalam).',
        story: 'Kalamkari was originally used by storytelling artists to illustrate scenes from epics as they traveled from village to village.',
        images: [
            {
                id: 'img-6',
                src: IMAGES.kalamkari1,
                alt: 'Ramayana Kalamkari',
            },
        ],
        artForm: artForms[3],
        state: indianStates[3],
        materials: ['Vegetable dyes', 'Cotton fabric'],
        dimensions: { width: 150, height: 90, unit: 'cm' },
        featured: true,
        price: 22000,
        year: 2023,
    },
    {
        id: 'artwork-7',
        slug: 'peacock-in-bloom',
        title: 'Peacock in Bloom',
        description: 'A colorful and patterned depiction of a peacock amidst blooming trees. The signature dots and lines of Gond art create a sense of movement and vibrancy.',
        story: 'For the Gonds, art is a way to ward off evil and invite good luck. Nature is the predominant theme in their work.',
        images: [
            {
                id: 'img-7',
                src: IMAGES.gond1,
                alt: 'Peacock Gond Art',
            },
        ],
        artForm: artForms[4],
        state: indianStates[4],
        materials: ['Acrylic on canvas', 'Natural pigments'],
        dimensions: { width: 60, height: 60, unit: 'cm' },
        featured: true,
        price: 6500,
        year: 2023,
    },
];

// Hero image for homepage
export const heroImage = IMAGES.heroImage;

// Featured Artworks
export const featuredArtworks = artworks.filter((a) => a.featured);

// Get artworks by art form
export function getArtworksByArtForm(artFormSlug: string): Artwork[] {
    return artworks.filter((a) => a.artForm.slug === artFormSlug);
}

// Get artworks by state
export function getArtworksByState(stateSlug: string): Artwork[] {
    return artworks.filter((a) => a.state.slug === stateSlug);
}

// Get artwork by slug
export function getArtworkBySlug(slug: string): Artwork | undefined {
    return artworks.find((a) => a.slug === slug);
}

// Get art form by slug
export function getArtFormBySlug(slug: string): ArtForm | undefined {
    return artForms.find((a) => a.slug === slug);
}

// Get state by slug
export function getStateBySlug(slug: string): IndianState | undefined {
    return indianStates.find((s) => s.slug === slug);
}
