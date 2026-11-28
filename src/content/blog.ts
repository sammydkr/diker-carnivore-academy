export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
  image: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "why-beef-first",
    title: "Why beef first, always",
    date: "November 12, 2026",
    readTime: "6 min",
    excerpt:
      "If the plate is complicated, the results get complicated. Beef is the simplest way to eat enough without inviting old habits back in.",
    image:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1600&q=80",
    body: [
      "Most people fail diets because the diet asks them to negotiate every meal. Carnivore, done properly, removes the negotiation.",
      "Beef first is not a slogan. It is a hierarchy. Ribeye, ground beef, and eggs cover protein, fat, and micronutrients without a supplement graveyard.",
      "When clients “add flexibility” too early, they usually add the exact foods that were keeping them inflamed. Earn the simplicity first. Then decide what, if anything, belongs on the plate later.",
    ],
  },
  {
    slug: "electrolytes-without-the-circus",
    title: "Electrolytes without the circus",
    date: "October 28, 2026",
    readTime: "5 min",
    excerpt:
      "Headaches in week one are rarely a sign the diet “isn’t for you.” They are usually salt, potassium, and water done poorly.",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1600&q=80",
    body: [
      "Drop carbohydrates and you drop stored water. Sodium leaves with it. If you keep eating like a low-salt dietitian pamphlet, you will feel wrecked.",
      "Salt your meat. Salt your water if you need to. Do not chase twelve powders. The Academy protocol uses a short list you can repeat on a Tuesday.",
      "If energy crashes after week one, we look at food quantity before we look at gadgets. Most people are simply not eating enough beef.",
    ],
  },
  {
    slug: "finish-the-thirty-days",
    title: "Finish the thirty days",
    date: "October 4, 2026",
    readTime: "7 min",
    excerpt:
      "Day 11 is where people get clever. Clever is how they return to the same body they were trying to leave.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80",
    body: [
      "The first week is logistics. The second week is identity. You stop being a person who “tries carnivore” and become a person who eats this way.",
      "That is why the Challenge is 30 days, not 7. Seven days is a stunt. Thirty days is enough time for sleep, skin, appetite, and mood to tell the truth.",
      "If you want the long game, finish the short one. Then we talk about maintenance like adults — not like a cheat-day brochure.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
