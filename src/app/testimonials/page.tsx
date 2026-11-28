import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Clients"
        title="Quiet results. Loud standards."
        body="A sample of the feedback Academy clients send when the experiment stops being an experiment."
      />
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="border border-gold/20 p-8">
              <p className="font-serif text-2xl leading-snug text-cream">
                “{item.quote}”
              </p>
              <footer className="mt-6 text-sm text-muted">
                <div className="text-gold">{item.name}</div>
                <div>{item.role}</div>
                <div className="mt-2">{item.result}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </Section>
    </>
  );
}
