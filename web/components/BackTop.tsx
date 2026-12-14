/** Back to the top of the page; shown and placed by initBackTop in lib/glide.ts. */
export function BackTop() {
  return (
    <button className="to-top" type="button" aria-label="Back to top">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
      <i className="tt-bar" aria-hidden="true" />
    </button>
  );
}
