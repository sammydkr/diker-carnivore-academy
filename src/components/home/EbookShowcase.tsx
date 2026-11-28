import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ebooks } from "@/content/ebooks";

export function EbookShowcase() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Field manuals"
        title="E-books built to be used, not collected."
        body="Short, expensive-feeling guides you can finish in an evening and apply the next morning."
      />
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {ebooks.map((book) => (
          <article key={book.slug} className="border border-gold/20 bg-ink-soft">
            <CoverImage
              src={book.image}
              alt=""
              className="aspect-[4/3]"
            />
            <div className="p-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-gold">
                {book.price} · {book.pages}
              </p>
              <h3 className="mt-3 font-serif text-2xl text-cream">{book.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{book.blurb}</p>
              <Link
                href="/ebooks"
                className="mt-5 inline-block text-[11px] tracking-[0.2em] uppercase text-gold hover:text-gold-bright"
              >
                View collection
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
