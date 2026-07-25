export type Property = {
  id: string;
  slug: string;
  title: string;
  location: string;
  city: string;
  country: string;
  price: number;
  status: "For Sale" | "For Rent" | "Sold";
  type: "Villa" | "Apartment" | "Penthouse" | "Townhouse" | "Studio";
  beds: number;
  baths: number;
  area: number;
  year: number;
  featured?: boolean;
  image: string;
  gallery: string[];
  description: string;
};

export const properties: Property[] = [
  {
    id: "001",
    slug: "kensington-garden-villa",
    title: "Kensington Garden Villa",
    location: "Phillimore Gardens",
    city: "London",
    country: "United Kingdom",
    price: 4250000,
    status: "For Sale",
    type: "Villa",
    beds: 5,
    baths: 4,
    area: 4200,
    year: 2023,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A sun-soaked garden villa with a private pool, floor-to-ceiling glazing, and uninterrupted views over Holland Park.",
  },
  {
    id: "002",
    slug: "tribeca-sky-penthouse",
    title: "Tribeca Sky Penthouse",
    location: "Franklin Street",
    city: "New York",
    country: "United States",
    price: 7900000,
    status: "For Sale",
    type: "Penthouse",
    beds: 4,
    baths: 3,
    area: 3600,
    year: 2022,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A top-floor residence wrapped in glass with 270-degree Hudson River views and a private rooftop terrace.",
  },
  {
    id: "003",
    slug: "le-marais-townhouse",
    title: "Le Marais Townhouse",
    location: "Rue des Archives",
    city: "Paris",
    country: "France",
    price: 2650000,
    status: "For Sale",
    type: "Townhouse",
    beds: 3,
    baths: 3,
    area: 2400,
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A quiet, cobblestone townhouse with a private courtyard and warm oak interiors throughout.",
  },
  {
    id: "004",
    slug: "soho-loft-studio",
    title: "SoHo Loft Studio",
    location: "Greene Street",
    city: "New York",
    country: "United States",
    price: 980000,
    status: "For Rent",
    type: "Studio",
    beds: 1,
    baths: 1,
    area: 620,
    year: 2024,
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A compact, cast-iron district studio designed for modern living with skyline views.",
  },
  {
    id: "005",
    slug: "notting-hill-apartment",
    title: "Notting Hill Apartment",
    location: "Lansdowne Crescent",
    city: "London",
    country: "United Kingdom",
    price: 1650000,
    status: "For Sale",
    type: "Apartment",
    beds: 2,
    baths: 2,
    area: 1350,
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "Bright corner apartment with a wraparound balcony overlooking a pastel-coloured crescent.",
  },
  {
    id: "006",
    slug: "bel-air-estate-villa",
    title: "Bel Air Estate Villa",
    location: "Stone Canyon Road",
    city: "Los Angeles",
    country: "United States",
    price: 12500000,
    status: "For Sale",
    type: "Villa",
    beds: 6,
    baths: 5,
    area: 5100,
    year: 2023,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "An expansive hillside estate set behind private hedgerows with a full outdoor kitchen and infinity pool deck.",
  },
  {
    id: "007",
    slug: "brickell-bay-loft",
    title: "Brickell Bay Loft",
    location: "South Miami Avenue",
    city: "Miami",
    country: "United States",
    price: 1450000,
    status: "For Rent",
    type: "Apartment",
    beds: 2,
    baths: 2,
    area: 1580,
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1594484208280-efa00f96fc21?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1594484208280-efa00f96fc21?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560184611-ff3e53f00e8f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "An industrial-edge waterfront loft with exposed beams, tall windows, and bay views at dusk.",
  },
  {
    id: "008",
    slug: "brera-sky-penthouse",
    title: "Brera Sky Penthouse",
    location: "Via Fiori Chiari",
    city: "Milan",
    country: "Italy",
    price: 6100000,
    status: "For Sale",
    type: "Penthouse",
    beds: 5,
    baths: 5,
    area: 4800,
    year: 2024,
    image:
      "https://images.unsplash.com/photo-1632743441209-8a09b8a37e25?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1632743441209-8a09b8a37e25?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752229-250ed79470f8?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "The city's most exclusive address — a duplex penthouse with a private elevator and rooftop infinity pool.",
  },
  {
    id: "009",
    slug: "chelsea-mews-townhouse",
    title: "Chelsea Mews Townhouse",
    location: "Cheyne Walk",
    city: "London",
    country: "United Kingdom",
    price: 3450000,
    status: "For Sale",
    type: "Townhouse",
    beds: 3,
    baths: 2,
    area: 2100,
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A riverside mews house steps from the Thames, with a sunlit kitchen and finished lower-ground floor.",
  },
  {
    id: "010",
    slug: "south-beach-crest-apartment",
    title: "South Beach Crest Apartment",
    location: "Ocean Drive",
    city: "Miami",
    country: "United States",
    price: 1180000,
    status: "For Rent",
    type: "Apartment",
    beds: 3,
    baths: 2,
    area: 1720,
    year: 2022,
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A breezy Art Deco corner apartment near the sea, freshly renovated with a modern open kitchen.",
  },
  {
    id: "011",
    slug: "beverly-hills-view-villa",
    title: "Beverly Hills View Villa",
    location: "Benedict Canyon Drive",
    city: "Los Angeles",
    country: "United States",
    price: 9800000,
    status: "For Sale",
    type: "Villa",
    beds: 5,
    baths: 5,
    area: 4600,
    year: 2024,
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "Framed by the canyon hillside, this residence pairs stone facades with warm minimalist interiors.",
  },
  {
    id: "012",
    slug: "montmartre-studio",
    title: "Montmartre Studio",
    location: "Rue Lepic",
    city: "Paris",
    country: "France",
    price: 545000,
    status: "For Rent",
    type: "Studio",
    beds: 1,
    baths: 1,
    area: 540,
    year: 2023,
    image:
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A tidy, light-filled studio on a cobbled hillside street, close to cafés and the funicular.",
  },
  {
    id: "013",
    slug: "passy-terraces-penthouse",
    title: "Passy Terraces Penthouse",
    location: "Avenue Paul Doumer",
    city: "Paris",
    country: "France",
    price: 5450000,
    status: "For Sale",
    type: "Penthouse",
    beds: 4,
    baths: 4,
    area: 4100,
    year: 2023,
    image:
      "https://images.unsplash.com/photo-1600566752229-250ed79470f8?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600566752229-250ed79470f8?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1632743441209-8a09b8a37e25?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "Wraparound terraces and a private plunge pool make this the address the arrondissement talks about.",
  },
  {
    id: "014",
    slug: "hampstead-greens-townhouse",
    title: "Hampstead Greens Townhouse",
    location: "Well Walk",
    city: "London",
    country: "United Kingdom",
    price: 2950000,
    status: "For Sale",
    type: "Townhouse",
    beds: 3,
    baths: 3,
    area: 2050,
    year: 2020,
    image:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A leafy, heath-adjacent townhouse with a shared garden square view and a freshly landscaped front garden.",
  },
  {
    id: "015",
    slug: "upper-east-side-apartment",
    title: "Upper East Side Apartment",
    location: "Madison Avenue",
    city: "New York",
    country: "United States",
    price: 1890000,
    status: "For Rent",
    type: "Apartment",
    beds: 2,
    baths: 2,
    area: 1280,
    year: 2021,
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "A well-kept prewar apartment on a tree-lined avenue, walking distance to Central Park.",
  },
  {
    id: "016",
    slug: "malibu-crescent-villa",
    title: "Malibu Crescent Villa",
    location: "Carbon Beach",
    city: "Los Angeles",
    country: "United States",
    price: 14200000,
    status: "For Sale",
    type: "Villa",
    beds: 5,
    baths: 4,
    area: 4400,
    year: 2024,
    image:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1600&auto=format&fit=crop",
    ],
    description:
      "Set directly on the sand, this villa brings resort-style oceanfront living to the coast.",
  },
];

export const cities = Array.from(new Set(properties.map((p) => p.city)));
export const types = Array.from(new Set(properties.map((p) => p.type)));
