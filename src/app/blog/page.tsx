import type { Metadata } from "next";
import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { posts } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes from the plate."
        body="Short essays on beef, electrolytes, and finishing what you start."
      />
      <Section>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="flex flex-col border border-gold/20">
              <CoverImage src={post.image} alt="" className="aspect-[16/10]" />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] tracking-[0.18em] uppercase text-gold">
                  {post.date} · {post.readTime}
                </p>
                <h2 className="mt-3 font-serif text-2xl text-cream">
                  <Link href={`/blog/${post.slug}`} className="hover:text-gold">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 text-[11px] tracking-[0.2em] uppercase text-gold"
                >
                  Read
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
