export type Ebook = {
  slug: string;
  title: string;
  price: string;
  blurb: string;
  pages: string;
  image: string;
  bullets: string[];
};

export const ebooks: Ebook[] = [
  {
    slug: "carnivore-reset",
    title: "The Carnivore Reset",
    price: "$29",
    pages: "64 pages",
    blurb:
      "The starter manual. What to eat, what to ignore, and how to get through the first 14 days without drama.",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=80",
    bullets: [
      "Clear food hierarchy: beef, salt, water, then the rest",
      "Electrolyte protocol that actually works",
      "What “keto flu” really is — and how to skip it",
    ],
  },
  {
    slug: "steak-and-strength",
    title: "Steak & Strength",
    price: "$39",
    pages: "88 pages",
    blurb:
      "Training and eating on an animal-based diet. Built for people who lift, work, and refuse to feel fragile.",
    image:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80",
    bullets: [
      "Protein targets without the spreadsheet obsession",
      "Pre/post training meals that digest clean",
      "A 12-week template you can run again and again",
    ],
  },
  {
    slug: "kitchen-of-a-carnivore",
    title: "Kitchen of a Carnivore",
    price: "$24",
    pages: "52 pages",
    blurb:
      "Recipes that respect the diet. Ribeye, organs, eggs, bone broth — cooked well, not “health-ified.”",
    image:
      "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=1200&q=80",
    bullets: [
      "30 meals you can repeat without boredom",
      "Budget cuts that still taste expensive",
      "Travel and restaurant playbook",
    ],
  },
];
