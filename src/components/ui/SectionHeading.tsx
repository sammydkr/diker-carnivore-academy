import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-gold">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-serif text-4xl leading-tight text-cream sm:text-5xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-5 text-base leading-7 text-muted">{body}</p>
      ) : null}
    </div>
  );
}
