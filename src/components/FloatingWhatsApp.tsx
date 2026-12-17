import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  return (
    <a href={buildWhatsAppUrl(siteConfig.defaultMessage)} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,.45)] ring-4 ring-white/70 transition hover:scale-105 sm:bottom-7 sm:right-7 sm:h-16 sm:w-16">
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s] motion-reduce:hidden" aria-hidden />
      <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}
