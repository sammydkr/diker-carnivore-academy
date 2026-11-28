"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "done">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("done");
  }

  if (status === "done") {
    return (
      <p className="border border-gold/30 px-4 py-4 text-sm text-cream">
        You are on the list. Watch your inbox for the next briefing.
      </p>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        placeholder="Your email"
        className="min-h-12 flex-1 border border-gold/30 bg-ink px-4 text-sm text-cream placeholder:text-muted"
      />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}
