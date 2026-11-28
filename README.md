# Diker Carnivore Academy

Premium marketing site for Diker Carnivore Academy — carnivore coaching, e-books, and the 30-Day Carnivore Challenge.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Free Google fonts (Cinzel, Cormorant Garamond, Outfit)
- Unsplash photography (replace with your own shots when ready)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update content (no redesign required)

| What | File |
| --- | --- |
| Name, email, socials, photos | `src/content/site.ts` |
| Navigation | `src/content/navigation.ts` |
| 30-Day Challenge | `src/content/challenge.ts` |
| E-books | `src/content/ebooks.ts` |
| Coaching tiers | `src/content/coaching.ts` |
| Testimonials | `src/content/testimonials.ts` |
| FAQs | `src/content/faqs.ts` |
| Blog posts | `src/content/blog.ts` |

Contact and newsletter forms currently confirm on the page. Wire them to Formspree, Buttondown, or your email provider when you have accounts.

Replace social URLs in `site.ts` before launch.
