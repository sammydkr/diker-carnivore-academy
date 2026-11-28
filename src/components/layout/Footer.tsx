import Link from "next/link";
import { navLinks } from "@/content/navigation";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

const socials = [
  { href: site.socials.instagram, label: "Instagram" },
  { href: site.socials.youtube, label: "YouTube" },
  { href: site.socials.tiktok, label: "TikTok" },
  { href: site.socials.x, label: "X" },
];

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-ink-soft">
      <Container className="grid gap-12 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-sm tracking-[0.3em] uppercase text-gold">
            {site.name}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
            Animal-based coaching for people who are done with half measures.
            Eat simply. Train honestly. Take the body back.
          </p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.24em] uppercase text-gold">
            Explore
          </p>
          <ul className="mt-4 grid gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.24em] uppercase text-gold">
            Connect
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 block text-sm text-cream hover:text-gold"
          >
            {site.email}
          </a>
          <ul className="mt-5 flex flex-wrap gap-4">
            {socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm text-muted hover:text-gold"
                  rel="noreferrer"
                  target="_blank"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-gold/15 py-6 text-center text-xs tracking-[0.16em] uppercase text-muted">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
