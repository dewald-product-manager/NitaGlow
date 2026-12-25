import Link from "next/link";

/** NitaGlow wordmark, vectorised from the original logo artwork. */
export function Logo({ className = "", invert = false }: { className?: string; invert?: boolean }) {
  return (
    <Link href="/" aria-label="NitaGlow home" className={`inline-block shrink-0 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed */}
      <img
        src="/nitaglow-logo.svg"
        alt="NitaGlow, a Vivanté distributor"
        width={335}
        height={141}
        className={`h-full w-auto ${invert ? "invert" : ""}`}
      />
    </Link>
  );
}
