import type { Metadata } from "next";
import { CoverImage } from "@/components/ui/CoverImage";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { images, site } from "@/content/site";

export const metadata: Metadata = {
  title: "My Story",
};

export default function StoryPage() {
  return (
    <>
      <PageHero
        eyebrow={site.founder}
        title="The body was keeping score. I finally listened."
        body="This is the short version of a long experiment: less food theater, more meat, and a life that no longer depends on caffeine and willpower."
      />
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <CoverImage
            src={images.ribeye}
            alt="Charred ribeye, sliced"
            className="aspect-[4/5]"
          />
          <article className="space-y-6 text-base leading-8 text-muted">
            <p>
              I built {site.name} because I was tired of watching people collect
              information and stay the same. I had been that person — researching
              myself into a corner while my energy, skin, and mood quietly
              declined.
            </p>
            <p>
              Carnivore was not a personality. It was a last clean experiment:
              eat animals, salt the food, sleep, lift, and stop making every meal
              a moral event. Within weeks the noise dropped. Hunger became
              regular. Training started to pay interest.
            </p>
            <p>
              The work now is translation. I take what actually held up under a
              real calendar — travel, family, a job — and turn it into protocols
              people can finish. No guru costume. No 47-step morning routine.
            </p>
            <p>
              If you want the map, start with an e-book or the 30-Day Challenge.
              If you want someone in the room while you do it, that is coaching.
            </p>
            <Button href="/contact">Work with me</Button>
          </article>
        </div>
      </Section>
    </>
  );
}
