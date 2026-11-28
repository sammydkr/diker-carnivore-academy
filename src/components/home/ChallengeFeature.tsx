import { Button } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import { Section } from "@/components/ui/Section";
import { challenge } from "@/content/challenge";
import { images } from "@/content/site";

export function ChallengeFeature() {
  return (
    <Section className="bg-ink-soft">
      <div className="grid overflow-hidden border border-gold/25 lg:grid-cols-2">
        <CoverImage
          src={images.grill}
          alt="Flame-grilled steaks"
          className="min-h-[320px] lg:min-h-full"
        />
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-gold">
            Featured program
          </p>
          <h2 className="mt-4 font-serif text-4xl text-cream sm:text-5xl">
            {challenge.name}
          </h2>
          <p className="mt-5 text-base leading-7 text-muted">{challenge.headline}</p>
          <p className="mt-4 text-sm leading-7 text-muted">{challenge.summary}</p>
          <p className="mt-6 font-serif text-3xl text-gold">{challenge.price}</p>
          <div className="mt-8">
            <Button href="/challenge">Join the challenge</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
