import { ChallengeFeature } from "@/components/home/ChallengeFeature";
import { CoachingPreview } from "@/components/home/CoachingPreview";
import { EbookShowcase } from "@/components/home/EbookShowcase";
import { FAQ } from "@/components/home/FAQ";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { StoryPreview } from "@/components/home/StoryPreview";
import { TestimonialsPreview } from "@/components/home/TestimonialsPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <StoryPreview />
      <ChallengeFeature />
      <EbookShowcase />
      <CoachingPreview />
      <TestimonialsPreview />
      <FAQ />
      <Newsletter />
    </>
  );
}
