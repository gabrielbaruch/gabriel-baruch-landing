import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icons";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="container-x flex items-center justify-between py-5">
        <a href="#inicio" className="flex items-center gap-3 text-ivory-50">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/60 font-serif text-lg text-gold-300">GB</span>
          <span className="leading-tight">
            <span className="block font-serif text-lg">{siteConfig.name}</span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-gold-300/90">{siteConfig.agency}</span>
          </span>
        </a>
        <a href={buildWhatsAppUrl(siteConfig.defaultMessage)} target="_blank" rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-ivory-50 transition hover:border-gold-400 hover:text-gold-300 sm:inline-flex">
          <WhatsAppIcon className="h-4 w-4" /> Fale comigo
        </a>
      </div>
    </header>
  );
}
