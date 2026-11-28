import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoverImage } from "@/components/ui/CoverImage";
import { Container } from "@/components/ui/Container";
import { getPost, posts } from "@/content/blog";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post?.title ?? "Article" };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article>
      <CoverImage src={post.image} alt="" className="h-[42vh] min-h-[260px] w-full" />
      <Container className="max-w-3xl py-16">
        <p className="text-[11px] tracking-[0.22em] uppercase text-gold">
          {post.date} · {post.readTime}
        </p>
        <h1 className="mt-4 font-serif text-4xl text-cream sm:text-5xl">{post.title}</h1>
        <div className="mt-8 space-y-5 text-base leading-8 text-muted">
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </article>
  );
}
