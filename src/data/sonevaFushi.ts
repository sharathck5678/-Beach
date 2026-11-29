export interface ResortCard {
  id: string;
  name: string;
  location: string;
  tagline: string;
  image: string;
  href: string;
}

export interface EditorialPillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  layout: "image-left" | "image-right";
  bgVariant: "primary" | "secondary";
}

export interface VillaCategory {
  id: string;
  index: number;
  title: string;
  tags: string[];
  quote: string;
  image: string;
  imageAlt: string;
  size: string;
  bedrooms: string;
  maxGuests: string;
  description: string;
  highlights: string[];
}

export interface ExperienceTab {
  id: string;
  index: number;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  primaryImage: string;
  primaryAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
}

export interface HostProfile {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  imageAlt: string;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  publication: string;
  quote: string;
}

export const RESORTS_MEGA_MENU: ResortCard[] = [
  {
    id: "moonlight",
    name: "Moonlight Beach Resorts",
    location: "Baa Atoll, Maldives",
    tagline:
      "The original chapter of island life made for all ages, hidden within a UNESCO Biosphere Reserve.",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80",
    href: "#top",
  },
  {
    id: "moonlight-lagoon",
    name: "Moonlight Lagoon",
    location: "Noonu Atoll, Maldives",
    tagline:
      "An energising chapter of island life, suspended above a 5.6-kilometre private lagoon.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",
    href: "#villas",
  },
  {
    id: "moonlight-sanctuary",
    name: "Moonlight Sanctuary",
    location: "Haa Dhaalu Atoll, Maldives",
    tagline:
      "A hidden chapter of island life, our most intimate sanctuary of just fourteen private villas.",
    image:
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=900&q=80",
    href: "#villas",
  },
];

export const RESORT_SUB_NAV = [
  { label: "Villas", href: "#villas" },
  { label: "Experiences", href: "#experiences" },
  { label: "Wellbeing", href: "#stewardship" },
  { label: "Moonlight Stars", href: "#soneva-stars" },
  { label: "The Den", href: "#experiences" },
  { label: "Dining", href: "#gastronomy" },
  { label: "Offers", href: "#festive" },
];

export const MANIFESTO_ANCHORS = [
  { label: "Gastronomy", href: "#gastronomy" },
  { label: "Stewardship", href: "#stewardship" },
  { label: "Moonlight Stars", href: "#soneva-stars" },
  { label: "Generous Villas", href: "#generous-villas" },
];

export const EDITORIAL_PILLARS: EditorialPillar[] = [
  {
    id: "gastronomy",
    eyebrow: "Gastronomy",
    title: "Nourish the Senses",
    description:
      "Arrive by zip-line through the jungle canopy to Flying Sauces for treetop dining above the ferns, or linger barefoot on sandbanks under a canopy of stars. Across more than twelve distinctive dining venues and our signature 24-hour chocolate, ice cream, and cheese rooms, every flavour is crafted from organic island gardens and sustainably line-caught waters.",
    ctaLabel: "Explore dining",
    ctaHref: "#experiences",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Candlelit fine dining table set beneath tropical palms at Moonlight",
    layout: "image-left",
    bgVariant: "secondary",
  },
  {
    id: "stewardship",
    eyebrow: "Stewardship",
    title: "Protecting What Matters",
    description:
      "Every pathway at Moonlight bends around ancient banyan trees rather than clearing them. At The Glass Studio and Maker's Place, discarded bottles are reborn as hand-blown art, while our Aquaterra marine conservation centre nurtures one of the region's most ambitious coral regeneration nurseries in the Baa Atoll UNESCO Biosphere Reserve.",
    ctaLabel: "Explore experiences",
    ctaHref: "#experiences",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Lush emerald jungle canopy and pristine turquoise reef in the Maldives",
    layout: "image-right",
    bgVariant: "primary",
  },
  {
    id: "soneva-stars",
    eyebrow: "Moonlight Stars",
    title: "From Astronomy to Star Moments",
    description:
      "Peer through the research-grade telescope with our Resident Astronomer at The Observatory as Saturn's rings and distant nebulae come into crystal focus. Throughout the year, our Moonlight Stars calendar welcomes Michelin-starred chefs, Grand Slam champions, and holistic wellbeing masters for rare, unscripted island residencies.",
    ctaLabel: "Explore happenings",
    ctaHref: "#experiences",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Clear starry night sky above the island observatory",
    layout: "image-left",
    bgVariant: "secondary",
  },
  {
    id: "generous-villas",
    eyebrow: "Generous Villas",
    title: "Space to be Together",
    description:
      "Designed for unhurried, multi-generational living, our private residences range from secluded one-bedroom hideaways to sprawling eleven-bedroom estates. Crafted from reclaimed timber and natural stone, each villa opens onto private stretches of white sand or turquoise lagoon, attended around the clock by your dedicated Barefoot Guardian.",
    ctaLabel: "Explore villas",
    ctaHref: "#villas",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Expansive timber-framed beachfront villa overlooking the Indian Ocean",
    layout: "image-right",
    bgVariant: "primary",
  },
];

export const VILLA_CATEGORIES: VillaCategory[] = [
  {
    id: "beach-villas",
    index: 1,
    title: "Beach Villas",
    tags: ["Beach access", "Jungle setting"],
    quote: "Tucked into the jungle, a haven revealed only to you.",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Secluded Beach Villa nestled in tropical foliage with direct sand access",
    size: "395 – 1,850 sqm",
    bedrooms: "1 to 4 Bedrooms",
    maxGuests: "Up to 8 Guests",
    description:
      "Set along sunrise or sunset shores, our Beach Villas are cocooned in dense coastal foliage with open-air garden bathrooms, private saltwater pools, and winding sandy paths straight to the sea.",
    highlights: [
      "Private freshwater or saltwater swimming pool",
      "Open-air garden bathroom with sunken bath",
      "Dedicated Barefoot Guardian 24/7",
      "Bicycles & tricycles for island exploration",
    ],
  },
  {
    id: "overwater-villas",
    index: 2,
    title: "Overwater Villas",
    tags: ["Direct water access", "Retractable roofs"],
    quote: "The ocean beneath you, nothing but horizon in front.",
    image:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Overwater Villa suspended above crystal-clear Maldivian lagoon",
    size: "584 – 857 sqm",
    bedrooms: "1 to 2 Bedrooms",
    maxGuests: "Up to 6 Guests",
    description:
      "Poised above the crystalline lagoon, our Water Reserves feature curving water slides into the Indian Ocean, catamaran nets over the reef, and retractable master bedroom roofs for stargazing from bed.",
    highlights: [
      "Retractable roof over the master bed",
      "Curving 23-metre water slide into the lagoon",
      "Sunken outdoor dining sala & catamaran nets",
      "Direct snorkelling access to the house reef",
    ],
  },
  {
    id: "signature-villas",
    index: 3,
    title: "Signature Villas",
    tags: ["Exceptional space", "Tailored experiences"],
    quote: "Not just a villa but a world to call your own.",
    image:
      "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Grand multi-bedroom Signature Reserve overlooking the ocean",
    size: "1,700 – 5,500 sqm",
    bedrooms: "5 to 11 Bedrooms",
    maxGuests: "Up to 22 Guests",
    description:
      "Our Private Reserves are architectural sanctuaries for families and gatherings—complete with private gyms, spa suites, wine cellars, cinema decks, and bespoke itineraries curated by your private chef and butler.",
    highlights: [
      "Up to 11 bedrooms across expansive private estates",
      "Private spa treatment room, sauna & steam",
      "In-villa wine cellar, cinema & children's playroom",
      "Private chef and dedicated Barefoot Guardian team",
    ],
  },
];

export const EXPERIENCE_TABS: ExperienceTab[] = [
  {
    id: "discovery",
    index: 1,
    label: "Discovery",
    eyebrow: "Discovery · 01 / 05",
    title: "Wonder at Every Turn",
    description:
      "Swim alongside gentle manta rays in Hanifaru Bay, master the ancient art of glassblowing at The Glass Studio, or watch classic films under the stars at Cinema Paradiso. Every day on Kunfunadhoo invites curiosity without a rigid schedule.",
    ctaLabel: "Discover more",
    ctaHref: "#stewardship",
    primaryImage:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    primaryAlt: "Snorkelling in crystal clear turquoise waters of Baa Atoll",
    secondaryImage:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
    secondaryAlt: "Artisanal glassblowing craft at The Glass Studio",
  },
  {
    id: "family",
    index: 2,
    label: "Family",
    eyebrow: "Family · 02 / 05",
    title: "A Playground for Every Generation",
    description:
      "The Den is one of the largest children's playgrounds in the Maldives—spanning over 1,300 square metres of pirate ships, Lego rooms, a recording studio, cinema, and mocktail bar, leaving young explorers enchanted while parents unwind.",
    ctaLabel: "The Den at Moonlight",
    ctaHref: "#hosts",
    primaryImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    primaryAlt: "Sunlit tropical beach playground for families",
    secondaryImage:
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=900&q=80",
    secondaryAlt: "Shaded palm boardwalks leading to The Den",
  },
  {
    id: "wellbeing",
    index: 3,
    label: "Wellbeing",
    eyebrow: "Wellbeing · 03 / 05",
    title: "Moonlight Soul & Island Healing",
    description:
      "Set within a tranquil jungle clearing and perched above the sea, Moonlight Soul blends ancient Ayurvedic and Traditional Chinese Medicine wisdom with regenerative wellness therapies, sound healing, and breathwork.",
    ctaLabel: "Explore our programming",
    ctaHref: "#soneva-stars",
    primaryImage:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    primaryAlt: "Serene open-air spa sanctuary surrounded by tropical greenery",
    secondaryImage:
      "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=80",
    secondaryAlt: "Sunrise mindfulness and yoga pavilion overlooking the sea",
  },
  {
    id: "dining",
    index: 4,
    label: "Dining",
    eyebrow: "Dining · 04 / 05",
    title: "From Treetops to Sandbanks",
    description:
      "Savour zero-kilometre tasting menus at Shades of Green harvested steps from your table, intimate omakase at So Hands On, or midnight gelato and artisan truffles in our complimentary 24-hour treat rooms.",
    ctaLabel: "Explore dining",
    ctaHref: "#gastronomy",
    primaryImage:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    primaryAlt: "Artisanal tasting course plated with organic island botanicals",
    secondaryImage:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
    secondaryAlt: "Intimate overwater sunset dining deck",
  },
  {
    id: "seasonal",
    index: 5,
    label: "Seasonal Moments",
    eyebrow: "Seasonal Moments · 05 / 05",
    title: "Rhythms of the Atoll",
    description:
      "Follow the southwest monsoon when hundreds of manta rays gather in Hanifaru Bay, or celebrate the dry northeast season with solstice feasts, visiting culinary maestros, and festive lantern-lit gatherings.",
    ctaLabel: "Explore seasonal moments",
    ctaHref: "#festive",
    primaryImage:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80",
    primaryAlt: "Golden sunset over tranquil Maldivian sandbank",
    secondaryImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
    secondaryAlt: "Lantern-lit evening gathering beneath tropical palms",
  },
];

export const HOSTS: HostProfile[] = [
  {
    id: "nuha",
    name: "Nuha",
    role: "The Den Manager",
    quote:
      "Seeing children arrive shy and leave with lifelong friends and sandy feet is the purest magic of this island.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Portrait of Nuha, The Den Manager at Moonlight",
  },
  {
    id: "shoel-alex",
    name: "Shoel and Alex",
    role: "Glass Artists",
    quote:
      "We take what the island no longer needs and shape it with fire into heirlooms that carry the colours of the reef.",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Portrait of Shoel and Alex, resident Glass Artists at The Glass Studio",
  },
  {
    id: "zakia",
    name: "Zakia",
    role: "Chocolatier",
    quote:
      "Every truffle begins with single-origin cacao and wild island botanicals—crafted fresh each morning for curious palates.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Portrait of Zakia, Chocolatier at Moonlight",
  },
];

export const FESTIVE_COLLAGE = [
  {
    src: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=80",
    alt: "Festive beachside celebration under golden Maldivian twilight",
  },
  {
    src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80",
    alt: "Candlelit New Year's Eve gala along the shoreline",
  },
  {
    src: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=80",
    alt: "Morning island yoga and wellness ritual during festive season",
  },
  {
    src: "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=900&q=80",
    alt: "Turquoise lagoon and overwater jetty in winter sunshine",
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "worlds-50-best",
    year: "2024",
    title: "The World's 50 Best Hotels — No. 8 & Lost Explorer Best Beach Hotel",
    publication: "The World's 50 Best",
    quote:
      "“The original barefoot luxury pioneer in the Maldives, where sustainability and unscripted joy live in effortless harmony.”",
  },
  {
    id: "conde-nast",
    year: "2024",
    title: "Gold List & Readers' Choice Awards — Best Resorts in the Indian Ocean",
    publication: "Condé Nast Traveler",
    quote:
      "“Thirty years on, Moonlight remains the benchmark for soulful, regenerative island hospitality.”",
  },
  {
    id: "forbes-five-star",
    year: "2025",
    title: "Five-Star Resort & Sustainability Leadership Distinction",
    publication: "Forbes Travel Guide",
    quote:
      "“An extraordinary sanctuary where private villas, culinary artistry, and ecological stewardship are woven into daily life.”",
  },
];
