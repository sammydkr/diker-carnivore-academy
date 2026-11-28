import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { images, site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      <Image
        src={images.hero}
        alt="Seared ribeye steak on a dark plate"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/78 to-black/35" />
      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-5 pb-20 pt-28 sm:px-8 sm:pb-28">
        <p className="fade-up text-[11px] font-semibold tracking-[0.38em] uppercase text-gold">
          {site.name}
        </p>
        <h1 className="fade-up mt-6 max-w-4xl font-serif text-4xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
          Take control of your health.
          <span className="mt-2 block text-gold">Take control of your life.</span>
        </h1>
        <p className="fade-up mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
          I am Diker — carnivore coach, content creator, and founder of{" "}
          {site.name}. If you are tired of feeling foggy, inflamed, and
          inconsistent, this is the room where that ends.
        </p>
        <div className="fade-up mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/challenge">Start your carnivore journey</Button>
          <Button href="/coaching" variant="outline">
            Explore programs
          </Button>
        </div>
      </div>
    </section>
  );
}
