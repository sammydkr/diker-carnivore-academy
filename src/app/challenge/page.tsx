import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { challenge } from "@/content/challenge";
import { images } from "@/content/site";

export const metadata: Metadata = {
  title: "30-Day Carnivore Challenge",
};

export default function ChallengePage() {
  return (
    <>
      <PageHero
        eyebrow={challenge.price}
        title={challenge.name}
        body={challenge.headline}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <CoverImage
            src={images.platter}
            alt="Steak platter with salt and herbs"
            className="aspect-[5/4]"
          />
          <div>
            <p className="text-base leading-8 text-muted">{challenge.summary}</p>
            <ul className="mt-8 space-y-3 text-sm leading-7 text-muted">
              {challenge.includes.map((item) => (
                <li key={item} className="border-l border-gold pl-4">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/contact">Enroll in the challenge</Button>
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {challenge.weeks.map((week) => (
            <article key={week.week} className="border border-gold/20 p-6">
              <p className="text-[11px] tracking-[0.24em] uppercase text-gold">
                {week.week}
              </p>
              <h2 className="mt-3 font-serif text-2xl text-cream">{week.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{week.body}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
