export interface NewsItem {
  title: string;
  source: string;
  date: string;
  year: number;
  description?: string;
  link?: string;
}

export const newsItems: NewsItem[] = [
  {
    title: "Soft Shell Makes Hard Ceramic Less Likely to Shatter",
    source: "Rice University",
    date: "July 2021",
    year: 2021,
    description:
      "Research from the group demonstrates a novel approach to toughening ceramics using soft metallic shells, published in collaboration with Rice University.",
  },
  {
    title: "Making Porous Structures via 3D Printing",
    source: "Current Science",
    date: "May 2021",
    year: 2021,
    description:
      "A feature article highlighting our work on additive manufacturing of porous metallic and ceramic structures for engineering applications.",
  },
  {
    title: "Finding Value in e-Waste",
    source: "Deccan Herald",
    date: "March 2021",
    year: 2021,
    description:
      "Media coverage of our sustainable approach to recovering precious metals and functional nanomaterials from electronic waste.",
  },
  {
    title: "Novel 2D Materials for Water Purification",
    source: "The Hindu",
    date: "January 2021",
    year: 2021,
    description:
      "Coverage of our research on graphene oxide-based membranes for clean water applications in rural India.",
  },
  {
    title: "IIT Kharagpur Team Develops Ultra-Light Metallic Foams",
    source: "Times of India",
    date: "November 2020",
    year: 2020,
    description:
      "Report on the development of ultra-low density metallic foams with potential applications in aerospace and defense sectors.",
  },
  {
    title: "High-Entropy Alloys: Materials of the Future",
    source: "Science Reporter",
    date: "August 2020",
    year: 2020,
    description:
      "A popular science article discussing our research on multi-component alloy systems and their unique properties.",
  },
];
