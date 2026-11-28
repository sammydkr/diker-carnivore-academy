import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="border-b border-gold/20 bg-[radial-gradient(circle_at_top,_rgba(198,161,91,0.12),_transparent_45%)]">
      <Container className="py-16 sm:py-24">
        <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-gold">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-tight text-cream sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted">{body}</p>
      </Container>
    </div>
  );
}
