// lib/data/categories.ts

export interface Category {
  name: string;
  slug: string;
  label?: string;
  image: string;
  span?: string;
}

export const categories: Category[] = [
  {
    name: "LATEST SLIDES",
    slug: "slides",
    label: "Trending Now",
    image: "public/White YSL Woven Slides.png",
    span: "md:col-span-2",
  },
  {
    name: "CHIC SANDALS",
    slug: "sandals",
    label: "Best Sellers",
    image: "public/Neon Green Thong Sandals.png",
    span: "md:col-span-2",
  },
  {
    name: "MULES",
    slug: "mules",
    label: "New Arrivals",
    image: "public/Brown Mesh Mules.png",
    span: "md:col-span-2",
  },
];

export const heroCategories = categories.slice(0, 5);

export const discoveryChips = [
  { id: 'trending', label: '🔥 Trending', context: 'Trending Styles' },
  { id: 'best-sellers', label: '⭐ Best Sellers', context: 'Best Sellers' },
  { id: 'just-dropped', label: '🆕 Just Dropped', context: 'New Arrivals' },
  { id: 'slides', label: '🩴 Slides', context: 'Slide Sandals' },
  { id: 'sandals', label: '👡 Sandals', context: 'Strappy Sandals' },
];

export const filterCategories = ['All', 'Slides', 'Sandals', 'Flats', 'Wedges'];

export const searchSuggestions = ['White YSL Slides', 'Leopard Wedges', 'Woven Slides', 'Gladiator Sandals', 'Prada Mesh'];

export const navSearchSuggestions = ['Slides', 'Sandals', 'Flats'];

export const navLinksData = [
  { label: "Shop All", href: "/shop", baseTextClass: "text-white", hoverTextClass: "hover:text-[#C6FF00]", underlineClass: "bg-[#C6FF00]", isLive: false },
  { label: "New Drops", href: "/shop?category=new-arrivals", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-white", underlineClass: "bg-white", isLive: false },
  { label: "Trending", href: "/shop?category=trending", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-white", underlineClass: "bg-white", isLive: false },
  { label: "Offers", href: "/shop?category=offers", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-[#FF0000]", underlineClass: "bg-[#FF0000]", isLive: true },
];

export const priceRanges = ['Under 400', '400 - 600', 'Over 600'];

export const filterSizes = ['37', '38', '39', '40', '41', '42'];