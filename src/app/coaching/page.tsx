import type { Metadata } from "next";
import { CoachingPreview } from "@/components/home/CoachingPreview";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Coaching",
};

export default function CoachingPage() {
  return (
    <>
      <PageHero
        eyebrow="Coaching"
        title="A coach is for the weeks you would normally quit."
        body="Foundation, Academy, and Private. Pick the container that matches how much oversight you actually need."
      />
      <CoachingPreview />
      <Section>
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl text-cream">How we work</h2>
          <ol className="mt-6 space-y-4 text-sm leading-7 text-muted">
            <li>1. You apply with your history, goals, and constraints.</li>
            <li>2. If it is a fit, we set the protocol and the check-in rhythm.</li>
            <li>3. You execute. I adjust. We do not decorate the process.</li>
          </ol>
        </div>
      </Section>
    </>
  );
}
