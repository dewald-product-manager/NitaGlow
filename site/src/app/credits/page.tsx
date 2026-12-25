import type { Metadata } from "next";
import Image from "next/image";
import { PHOTO_CREDITS } from "@/data/site";

export const metadata: Metadata = {
  title: "Photography credits",
  robots: { index: false },
};

export default function CreditsPage() {
  return (
    <div className="container-x pb-20 pt-12 lg:pt-16">
      <h1 className="display text-[clamp(2.5rem,5vw,4rem)]">Photography credits</h1>
      <p className="mt-4 max-w-xl text-ink-soft">
        Product photography is by Vivanté. Editorial photography is from Unsplash, used under the Unsplash licence. With thanks to the photographers.
      </p>
      <ul className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
        {PHOTO_CREDITS.map((c) => (
          <li key={c.file}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-tile bg-paper">
              <Image src={`/images/editorial/${c.file}`} alt="" fill sizes="(min-width: 768px) 22vw, 46vw" className="object-cover" />
            </div>
            <p className="mt-2 text-sm">
              Photo by{" "}
              <a href={`${c.url}?utm_source=nitaglow&utm_medium=referral`} target="_blank" rel="noopener noreferrer" className="link">
                {c.by}
              </a>{" "}
              on{" "}
              <a href="https://unsplash.com/?utm_source=nitaglow&utm_medium=referral" target="_blank" rel="noopener noreferrer" className="link">
                Unsplash
              </a>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
