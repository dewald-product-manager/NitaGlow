import Link from 'next/link';

/* Every page closes with a link to the next chapter. */

export function NextUp({ href, title }: { href: string; title: string; land?: string }) {
  return (
    <>
      <section className="next-up" data-nextup>
        <Link className="wrap" href={href}>
          <span className="eyebrow-n">Next chapter</span>
          <strong className="nu-title">{title}</strong>
          <span className="go" aria-hidden="true">
            <svg className="nu-ring" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" pathLength="1" />
            </svg>
            <svg className="nu-arrow" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path className="nu-shaft" d="M2 12h35" />
              <path className="nu-head" d="M30 5l7 7-7 7" />
            </svg>
          </span>
        </Link>
      </section>
    </>
  );
}
