import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { coachingTiers } from "@/content/coaching";
import { cn } from "@/lib/utils";

export function CoachingPreview() {
  return (
    <Section className="bg-ink-soft">
      <SectionHeading
        eyebrow="Private work"
        title="Coaching for people who want a standard, not a hobby."
        body="Three containers. One outcome: you stop improvising with your health."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {coachingTiers.map((tier) => (
          <article
            key={tier.name}
            className={cn(
              "flex flex-col border p-8",
              "featured" in tier && tier.featured
                ? "border-gold bg-ink"
                : "border-gold/20",
            )}
          >
            <p className="text-[11px] tracking-[0.24em] uppercase text-gold">
              {tier.duration}
            </p>
            <h3 className="mt-3 font-serif text-3xl text-cream">{tier.name}</h3>
            <p className="mt-2 text-sm text-gold">{tier.price}</p>
            <p className="mt-4 text-sm leading-7 text-muted">{tier.description}</p>
            <ul className="mt-6 flex-1 space-y-2 text-sm text-muted">
              {tier.features.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/contact" variant={"featured" in tier && tier.featured ? "gold" : "outline"}>
                Apply
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
