"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/content/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-sm tracking-[0.28em] uppercase text-gold"
        >
          {site.shortName}
          <span className="ml-2 hidden font-sans text-[10px] tracking-[0.18em] text-cream sm:inline">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-[11px] tracking-[0.16em] uppercase transition-colors",
                pathname === link.href
                  ? "text-gold"
                  : "text-muted hover:text-cream",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/challenge"
          className="hidden min-h-10 items-center bg-gold px-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-ink md:inline-flex"
        >
          Start now
        </Link>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-gold/40 text-cream lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden className="text-lg">
            {open ? "×" : "☰"}
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-gold/20 bg-ink px-5 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 text-sm tracking-[0.12em] uppercase text-cream"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
