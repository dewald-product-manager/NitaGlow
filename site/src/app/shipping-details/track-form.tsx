"use client";

import { useState } from "react";
import { SITE } from "@/data/site";

// TODO: connect to the courier's tracking API once a courier is chosen.
export function TrackForm() {
  const [ref, setRef] = useState<string | null>(null);
  const [error, setError] = useState(false);
  return (
    <>
      <form
        className="mt-8 flex flex-col gap-3 sm:flex-row"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const v = (new FormData(e.currentTarget).get("ref") ?? "").toString().trim();
          setError(!v);
          setRef(v || null);
        }}
      >
        <label htmlFor="ref" className="sr-only">Order number or tracking reference</label>
        <input id="ref" name="ref" placeholder="e.g. NG-M4X2A1B7C" className="field flex-1" aria-invalid={error} aria-describedby={error ? "ref-error" : undefined} onInput={() => setError(false)} />
        <button type="submit" className="btn btn-primary">Track order</button>
      </form>
      {error && <p id="ref-error" className="mt-2 text-sm text-alert">Enter your order number, which starts with NG-.</p>}
      {ref && (
        <div className="mt-8 rounded-tile bg-paper p-6" role="status">
          <p className="font-semibold">Order {ref}</p>
          <p className="mt-2 text-ink-soft">
            Online tracking is coming soon. For an update on this order now, email{" "}
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Order ${ref}`)}`} className="underline underline-offset-4">{SITE.email}</a> or{" "}
            <a href={`${SITE.whatsapp}?text=${encodeURIComponent(`Hi Nita Glow, could I get an update on order ${ref}?`)}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              WhatsApp us
            </a>{" "}
            with your order number.
          </p>
        </div>
      )}
    </>
  );
}
