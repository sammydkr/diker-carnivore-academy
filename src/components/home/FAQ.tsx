import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/faqs";

export function FAQ() {
  return (
    <Section className="bg-ink-soft">
      <SectionHeading
        eyebrow="Questions"
        title="Straight answers before you buy."
      />
      <div className="mt-10 divide-y divide-gold/20 border-y border-gold/20">
        {faqs.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="cursor-pointer list-none font-serif text-xl text-cream marker:content-none">
              <span className="flex items-center justify-between gap-4">
                {item.q}
                <span className="text-gold transition-transform group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
