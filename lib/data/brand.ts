// lib/data/brand.ts
import { Truck, MessageCircle, Star, Sparkles, Tag, CheckCircle, ShieldCheck } from 'lucide-react';

export const brand = {
  name: "Novvys Wholesale",
  shortName: "Novvys",
  logo: "/White YSL Woven Slides.png",
  tagline: "New Arrivals Wholesale Shoes",
  description:
    "Trendy, comfortable, and affordable wholesale footwear for all. Shop the latest slides, sandals, flats, and wedges.",
  location: "Nairobi City Centre 3rd Flr 331 & Kisumu KCity B10222",
  seo: {
    title: "Novvys Wholesale | Trendy Footwear",
    description: "Premium wholesale women's shoes, slides, and sandals. Visit us in Nairobi or Kisumu, or order via WhatsApp for fast countrywide delivery.",
  },

  hero: {
    badge: "Premium Wholesale Footwear in Kenya",
    headlineTop: "TRENDING",
    headlineHighlight: "FOOTWEAR",
    backgroundImage: "/pexels-nathanjhilton-9244881.jpg",
    ctaPrimary: "Order on WhatsApp",
    ctaSecondary: "Shop Collection",
  },

  sections: {
    featured: {
      title: "Featured Collections",
      subtitle: "Find your perfect pair. Browse by style and step out in the latest trends."
    },
    flashDeals: {
      badge: "Live Now",
      title: "Flash Deals",
      subtitle: "Grab your favorite styles like our Leopard Platform Wedges before they're gone.",
      cta: "View All Deals"
    },
    newArrivals: {
      badge: "Updated Weekly",
      title: "New Arrivals",
      subtitle: "Fresh wholesale styles added weekly — be the first to own them.",
      cta: "View All Arrivals",
      trendingBadgePrefix: "Trending in" 
    },
    bestSellers: {
      badge: "Customer Favorites",
      title: "BEST SELLERS",
      subtitle: "Trusted and loved by over 104,000 followers on TikTok.",
      cta: "View All Favorites"
    },
    whyUs: {
      badge: "Trust & Reliability",
      titleTop: "WHY SHOP WITH",
      subtitle: "We focus on premium quality, unbeatable wholesale prices, and fast service with physical stores in Nairobi and Kisumu."
    },
    reviews: {
      badge: "Real Customers from TikTok & WhatsApp",
      titleTop: "WHAT OUR",
      titleBottom: "CUSTOMERS SAY"
    },
    whatsappCta: {
      badge: "We Are Online",
      titleTop: "START YOUR",
      titleBottom: "ORDER NOW",
      subtitle: "Chat with us directly on WhatsApp to confirm size, color, and delivery in minutes."
    }
  },

  whatsappNumber: "254798743074",
  whatsappMessage: {
    general:
      "Hello Novvys Wholesale,\n\nI would like to place an order.\n\nShoe Screenshot/Name:\n\nShoe Size:\nPreferred Colour:\nDelivery Location:\n\nPlease confirm availability and total price.\n\nThank you.",
  },
  socialLinks: {
    instagram: "https://instagram.com/novvys.wholesale",
    facebook: "https://facebook.com/novvys.wholesale",
    tiktok: "https://tiktok.com/@novvys.wholesale480",
  },
  deliveryInfo: {
    standard: "Countrywide shipping via trusted couriers",
    nairobi: "Fast delivery available within Nairobi (Dispatched from City Centre)",
  },
  trustStatements: [
    "Fast Countrywide Delivery",
    "Unbeatable Wholesale Prices",
    "WhatsApp Ordering",
    "Two Store Locations (Nairobi & Kisumu)",
  ],
  features: [
    {
      title: "Trendy Styles",
      description: "Every pair is carefully selected to ensure comfort, durability, and the latest modern style."
    },
    {
      title: "Wholesale Pricing",
      description: "Get the best value for your money with our competitive wholesale pricing on all footwear."
    },
    {
      title: "Fast Delivery",
      description: "We process and deliver orders promptly so you receive your items as fast as possible across Kenya."
    },
    {
      title: "WhatsApp Ordering",
      description: "No complicated checkout — just send a shoe screenshot/name, size, and location to place your order instantly."
    }
  ],
  whatsappTrustSignals: [
    "Fast response within minutes",
    "Secure and reliable",
    "Quick countrywide delivery available",
    "Over 100K TikTok Followers"
  ],
  whatsappMockChat: [
    {
      sender: "user",
      text: `Hello Novvys Wholesale

I'd like to order:

• Fendi Pattern Platform Slides
Reference Image: 1000676371.png
Size: 39 

Delivery: Westlands

Subtotal: KSh 800

Please confirm availability, total payable and payment method.

Thank you.

`,
      time: "10:05 AM"
    },
    {
      sender: "brand",
      text: `Yes, it's available.

Total including fast delivery: KSh 1,000

You can pay via M-Pesa.

Send the confirmation message once payment is complete.
`,
      time: "10:06 AM"
    }
  ],
  salesCallout: "Step Out in Style 💯",
  
  featuredImages: [
    "1000676369.png",
    "1000676371.png",
    "1000676373.png",
    "1000676385.png",
    "1000676387.png",
    "1000676388.png",
    "1000676392.png",
    "1000676394.png"
  ]
};

export const announcementMessages = [
  { text: "Fast Delivery Countrywide", icon: Truck },
  { text: "Nairobi City Centre 3rd Flr 331", icon: Star },
  { text: "Kisumu KCity B10222", icon: Star },
  { text: "Over 104K TikTok Followers", icon: Sparkles },
  { text: "New Arrivals Weekly", icon: Tag },
];

export const cartTrustFeatures = [
  { text: "Countrywide Shipping", icon: Truck },
  { text: "Best Wholesale Prices", icon: CheckCircle },
  { text: "Secure Ordering", icon: ShieldCheck },
  { text: "WhatsApp Support", icon: MessageCircle },
];

export const footerQuickShopLinks = [
  { label: "Latest Slides", href: "/shop?category=slides" },
  { label: "Strappy Sandals", href: "/shop?category=sandals" },
  { label: "Chic Flats", href: "/shop?category=flats" },
  { label: "Platform Wedges", href: "/shop?category=wedges" },
  { label: "Best Sellers", href: "/shop?category=best-sellers" },
];

export const footerSupportLinks = [
  { label: "How to Order", href: "/how-to-order" },
  { label: "Delivery Info", href: "/delivery" },
  { label: "Store Locations", href: "/locations" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "FAQ", href: "/faq" },
];