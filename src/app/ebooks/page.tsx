import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { ebooks } from "@/content/ebooks";

export const metadata: Metadata = {
  title: "E-books",
};

export default function EbooksPage() {
  return (
    <>
      <PageHero
        eyebrow="Library"
        title="Manuals you can finish before dinner."
        body="Each book is a complete protocol — what to eat, how to cook, and how to train without turning dinner into a research project."
      />
      <Section>
        <div className="space-y-16">
          {ebooks.map((book, index) => (
            <article
              key={book.slug}
              className="grid items-center gap-8 border-b border-gold/15 pb-16 last:border-0 last:pb-0 lg:grid-cols-2"
            >
              <CoverImage
                src={book.image}
                alt=""
                className={`aspect-[4/3] ${index % 2 ? "lg:order-2" : ""}`}
              />
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
                  {book.price} · {book.pages}
                </p>
                <h2 className="mt-3 font-serif text-4xl text-cream">{book.title}</h2>
                <p className="mt-4 text-base leading-8 text-muted">{book.blurb}</p>
                <ul className="mt-6 space-y-2 text-sm text-muted">
                  {book.bullets.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="/contact">Request this book</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
