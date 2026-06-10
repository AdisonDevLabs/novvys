// lib/data/testimonials.ts

export interface Testimonial {
  id: string | number;
  name: string;
  location?: string;
  rating: number;
  text: string;
  product?: string;
  profile: string;
  date?: string;
  purchased?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Mercy W. – Nairobi",
    location: "Nairobi",
    rating: 5,
    text: "The YSL woven slides are absolutely stunning and so comfortable! They look exactly like the photos and delivery was incredibly fast.",
    product: "White YSL Woven Slides",
    profile: "https://picsum.photos/seed/mercy/150/150",
  },
  {
    id: 2,
    name: "Faith K. – Nakuru",
    location: "Nakuru",
    rating: 5,
    text: "I ordered the beaded bow slides via WhatsApp and received them the same day. Incredible quality for the price, definitely buying more pairs!",
    product: "Tan Beaded Bow Slides",
    profile: "https://picsum.photos/seed/faith/150/150",
  },
  {
    id: 3,
    name: "Sharon A. – Mombasa",
    location: "Mombasa",
    rating: 5,
    text: "The leopard wedges give the perfect amount of lift. They are super stable to walk in and the clear straps are durable.",
    product: "Leopard Print Platform Wedges",
    profile: "https://picsum.photos/seed/sharon/150/150",
  },
];

export const productReviews: Testimonial[] = [
  {
    id: 1,
    name: "Mercy W.",
    location: "Nairobi",
    rating: 5,
    date: "2 weeks ago",
    text: "The quality exceeded my expectations. Super comfortable for everyday wear and the gold detailing looks incredibly premium.",
    purchased: true,
    profile: "https://picsum.photos/seed/mercy/150/150",
  },
  {
    id: 2,
    name: "Joy M.",
    location: "Kisumu",
    rating: 5,
    date: "3 days ago",
    text: "Obsessed with the pink bow slides! They are lightweight, fit true to size, and add the perfect pop of color to any outfit.",
    purchased: true,
    profile: "https://picsum.photos/seed/joy/150/150",
  },
  {
    id: 3,
    name: "Brenda O.",
    location: "Eldoret",
    rating: 4,
    date: "1 month ago",
    text: "Love the design of the mesh mules and fast countrywide delivery. Fits perfectly, just wish the brown shade was slightly darker.",
    purchased: true,
    profile: "https://picsum.photos/seed/brenda/150/150",
  },
];

export const reviewAvatars = [
  "https://picsum.photos/seed/user1/100/100",
  "https://picsum.photos/seed/user2/100/100",
  "https://picsum.photos/seed/user3/100/100"
];

export const reviewStats = {
  averageRating: "4.8/5 Average Rating",
  totalCustomers: "5,000+ Happy Customers"
};