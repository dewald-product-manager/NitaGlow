import { SITE } from "@/data/site";

export function AnnouncementBar() {
  return (
    <aside aria-label="Help choosing" className="bg-ink text-white">
      <p className="container-x flex min-h-9 items-center justify-center gap-x-2 py-1.5 text-center text-xs sm:text-[0.8125rem]">
        <span className="text-white/75">Not sure where to start?</span>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="link font-semibold">
          Ask us on WhatsApp. It&apos;s free.
        </a>
      </p>
    </aside>
  );
}
