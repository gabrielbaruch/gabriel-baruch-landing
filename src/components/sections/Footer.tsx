import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GlobeIcon, InstagramIcon, WhatsAppIcon } from "@/components/Icons";

export function Footer() {
  const { instagram, agencySite } = siteConfig.contact;
  const links = [
    instagram && { href: `https://instagram.com/${instagram}`, label: "Instagram", Icon: InstagramIcon },
    { href: buildWhatsAppUrl(siteConfig.defaultMessage), label: "WhatsApp", Icon: WhatsAppIcon },
    { href: agencySite, label: "Site FCX Imobiliária", Icon: GlobeIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof GlobeIcon }[];

  return (
    <footer className="border-t border-ivory-200 bg-ivory-100 pb-28 pt-14 sm:pb-14">
      <div className="container-x flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-serif text-2xl text-forest-950">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-stone-600">{siteConfig.role}</p>
          <p className="mt-3 text-sm leading-relaxed text-stone-500">
            {siteConfig.creci}<br />{siteConfig.agency}<br />{siteConfig.city}
          </p>
        </div>
        <nav aria-label="Redes e contatos" className="flex gap-3">
          {links.map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
              className="grid h-12 w-12 place-items-center rounded-full border border-forest-900/15 text-forest-900 transition hover:border-gold-500 hover:bg-forest-900 hover:text-gold-300">
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </nav>
      </div>
      <p className="container-x mt-10 text-xs text-stone-400">
        © {new Date().getFullYear()} {siteConfig.name}. Imagens meramente ilustrativas, não representam imóveis disponíveis.
      </p>
    </footer>
  );
}
