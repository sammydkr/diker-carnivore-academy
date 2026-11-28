import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell me where you are. We will decide if this is the work."
        body="Applications, challenge questions, and press all land here."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4 text-sm leading-7 text-muted">
            <p>
              Direct line:{" "}
              <a className="text-gold hover:text-gold-bright" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
            <p>
              Instagram, YouTube, TikTok, and X links live in the footer. Point
              them at your real profiles when you publish.
            </p>
            <p>
              If you are applying for Academy or Private coaching, include your
              age, current diet, and what you have already tried.
            </p>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
