"use client";

import { useState } from "react";

// TODO: connect to the mailing list provider once chosen (Mailchimp, Klaviyo, etc.).
export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  return state === "done" ? (
    <p className="mt-4 text-sm text-white" role="status">
      You&apos;re subscribed. Watch your inbox for our next update.
    </p>
  ) : (
    <form
      className="mt-4 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const email = new FormData(e.currentTarget).get("email")?.toString() ?? "";
        setState(/^\S+@\S+\.\S+$/.test(email) ? "done" : "error");
      }}
      noValidate
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Email address"
        aria-invalid={state === "error"}
        aria-describedby={state === "error" ? "newsletter-error" : undefined}
        onChange={() => state === "error" && setState("idle")}
        className="h-12 min-w-0 flex-1 rounded-full border border-white/25 bg-white/5 px-5 text-white placeholder:text-white/50 focus:border-white focus:outline-none"
      />
      <button type="submit" className="btn h-12 bg-white text-ink hover:bg-mist">
        Subscribe
      </button>
      {state === "error" && (
        <p id="newsletter-error" className="sr-only" role="alert">
          Enter a valid email address, like name@example.com.
        </p>
      )}
    </form>
  );
}
