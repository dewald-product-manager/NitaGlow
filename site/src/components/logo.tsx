import Link from "next/link";

/** Nita Glow wordmark (Bodoni-derived, drawn as paths). Inherits colour from the text. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-3 -7 482 92" className={className} aria-hidden focusable="false">
      <g fill="currentColor" fillRule="evenodd">
        <path transform="translate(0 0)" d="M1 0H21L68 59V15C68 5 66 3 57 2V0H83V2C75 3 72 5 72 15V81H69L14 12V65Q14 78 25 78V80H0V78Q10 78 10 65V9Q6 3 1 2Z" />
        <path transform="translate(82 0)" d="M1 27Q12 26 18 23V71Q18 78 25 78V80H0V78Q7 78 7 71V36Q7 29 1 29Z M6 7A6.45 6.45 0 1 0 18.9 7A6.45 6.45 0 1 0 6 7Z" />
        <path transform="translate(108 0)" d="M0 25C9 22 14 16 16 6H18V25H33V28H18V66C18 78 26 81 34 71L36 72C33 78 28 81 21 81Q7 81 7 67V28H0Z" />
        <path transform="translate(146 0)" d="M5 38C5 28 16 23 28 23C42 23 47 29 47 40V70C47 77 50 79 55 74L56 76C53 80 50 81 45 81Q37 81 36 72Q29 81 18 81C8 81 2 75 2 67C2 53 17 51 36 45V39C36 29 33 25.6 25 25.6C19 25.6 14 28 14 31C14 34 17 35 17 38A6 6 0 0 1 5 38Z M36 48C21 53 14 55 14 66C14 78 26 81 36 69Z" />
        <path transform="translate(222 0)" d="M71 25H68C64 9 56 1.2 42 1.2C23 1.2 16 19 16 41C16 64 25 78.6 43 78.6C51 78.6 57 76.8 61 72V56C61 48 58 47 49 46V44H82V46C75 47 74 48 74 56V73C67 77 55 82 42 82C19 82 1 66 1 41C1 16 20 -2 42 -2C56 -2 61 4 65 4Q68 4 69 0H71ZM9 34C8.5 40 7 43 4 43.7C7 44.5 8.5 47 9 53C9.6 47 11 44.5 14 43.7C11 43 9.6 40 9 34Z" />
        <path transform="translate(306 0)" d="M0 -1L18 -5V71Q18 78 25 78V80H-1V78Q7 78 7 71V9Q7 1 0 1Z" />
        <path transform="translate(334 0)" d="M28 23C44 23 55 35 55 52C55 69 43 81.5 28 81.5C12 81.5 1 69 1 52C1 35 13 23 28 23ZM28 25.4C17 25.4 13 36 13 52C13 67 17 79.1 28 79.1C39 79.1 43 67 43 52C43 36 39 25.4 28 25.4Z" />
        <path transform="translate(389 0)" d="M0 25H25V27C19 27 18 29 20 34L32 65L43 35C41 29 39 27 34 27V25H58V27C52 27 51 29 53 35L64 65L74 36Q77 27 69 27V25H88V27Q82 27 78 36L61 81H58L44.8 39.5L29 81H26L8 35Q5 27 0 27Z" />
      </g>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Nita Glow home" className={`inline-flex shrink-0 items-center text-ink ${className}`}>
      <Wordmark className="h-full w-auto" />
    </Link>
  );
}
