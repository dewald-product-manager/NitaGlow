import { SITE } from "@/data/site";
import { WhatsAppIcon } from "./icons";

export function WhatsAppButton() {
  return (
    <a
      href={`${SITE.whatsapp}?text=${encodeURIComponent("Hi NitaGlow, I'd like advice on a Vivanté routine.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 flex h-14 items-center gap-2 rounded-full bg-[#1f7a4d] pl-4 pr-5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(16,60,36,0.6)] hover:bg-[#17633e]"
    >
      <WhatsAppIcon />
      <span className="hidden sm:inline">Ask us on WhatsApp</span>
      <span className="sm:hidden">Chat</span>
    </a>
  );
}
