import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/testimonials";

export function TestimonialsPreview() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Results"
        title="What happens when the plate gets honest."
      />
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {testimonials.slice(0, 2).map((item) => (
          <blockquote key={item.name} className="border-l border-gold pl-6">
            <p className="font-serif text-2xl leading-snug text-cream">
              “{item.quote}”
            </p>
            <footer className="mt-6 text-sm text-muted">
              <span className="text-gold">{item.name}</span> · {item.role}
              <div className="mt-1">{item.result}</div>
            </footer>
          </blockquote>
        ))}
      </div>
      <div className="mt-10">
        <Button href="/testimonials" variant="outline">
          All testimonials
        </Button>
      </div>
    </Section>
  );
}
