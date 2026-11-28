"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "done">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("done");
  }

  if (status === "done") {
    return (
      <p className="border border-gold/30 p-6 text-sm leading-7 text-cream">
        Message received. If this is an application for coaching, I will reply
        with next steps.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" required />
        <Field id="email" label="Email" type="email" required />
      </div>
      <div>
        <label htmlFor="interest" className="text-[11px] tracking-[0.2em] uppercase text-gold">
          I am interested in
        </label>
        <select
          id="interest"
          name="interest"
          className="mt-2 min-h-12 w-full border border-gold/30 bg-ink px-4 text-sm text-cream"
          defaultValue="challenge"
        >
          <option value="challenge">30-Day Challenge</option>
          <option value="ebooks">E-books</option>
          <option value="coaching">Coaching</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="text-[11px] tracking-[0.2em] uppercase text-gold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="mt-2 w-full border border-gold/30 bg-ink px-4 py-3 text-sm text-cream"
        />
      </div>
      <Button type="submit">Send message</Button>
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  required,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[11px] tracking-[0.2em] uppercase text-gold">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="mt-2 min-h-12 w-full border border-gold/30 bg-ink px-4 text-sm text-cream"
      />
    </div>
  );
}
