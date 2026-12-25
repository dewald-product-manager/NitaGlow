import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x max-w-3xl py-24">
      <h1 className="display text-[clamp(2.75rem,6vw,5rem)]">We can&apos;t find that page.</h1>
      <p className="mt-4 text-lg text-ink-soft">The link may be from our old website. Everything is still here: browse the full range or find a routine for your skin.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="btn btn-primary">Shop all products</Link>
        <Link href="/skin-concerns" className="btn btn-secondary">Find your routine</Link>
      </div>
    </div>
  );
}
