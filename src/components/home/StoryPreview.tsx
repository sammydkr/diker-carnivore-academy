import { Button } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/content/site";

export function StoryPreview() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -left-3 -top-3 hidden h-full w-full border border-gold/30 lg:block" />
          <CoverImage
            src={images.portrait}
            alt="Portrait placeholder of Diker, founder of Diker Carnivore Academy"
            className="aspect-[4/5] w-full"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="My transformation"
            title="I did not find carnivore. I needed it."
            body="I was the person giving advice while privately bargaining with food, energy, and willpower. The plate got simpler. The life got louder in the right ways."
          />
          <ul className="mt-8 space-y-4 text-sm leading-7 text-muted">
            <li>Inflammation down. Sleep back. Training that finally paid off.</li>
            <li>No more 40-ingredient “healthy” meals that left me hungry.</li>
            <li>A standard I could keep on a busy week — not just a perfect Sunday.</li>
          </ul>
          <div className="mt-8">
            <Button href="/story" variant="outline">
              Read the full story
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
