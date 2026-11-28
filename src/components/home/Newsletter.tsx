import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export function Newsletter() {
  return (
    <Section>
      <div className="grid gap-8 border border-gold/25 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-gold">
            Briefing
          </p>
          <h2 className="mt-4 font-serif text-4xl text-cream">
            One letter. No noise.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
            Protocols, steak notes, and client lessons from {site.founder}. Short
            enough to read with coffee. Useful enough to change dinner tonight.
          </p>
        </div>
        <NewsletterForm />
      </div>
    </Section>
  );
}
