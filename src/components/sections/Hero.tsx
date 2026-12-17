import { siteConfig } from "@/config/site";
import { buttonClass } from "@/components/Button";
import { HomeIcon, KeyIcon, MapPinIcon } from "@/components/Icons";
import { OpenFormButton } from "@/components/forms/LeadModal";
import { SmartImage } from "@/components/SmartImage";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest-950 text-ivory-50">
      <SmartImage src={siteConfig.images.hero} alt="Imagem ilustrativa de uma casa de alto padrão" fill priority sizes="100vw" wrapperClassName="!absolute inset-0 -z-10" className="scale-105" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950 via-forest-950/80 to-forest-950/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/80 to-transparent" />

      <div className="container-x pb-12 pt-32 sm:pb-20">
        <div className="max-w-2xl">
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-950/40 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-300 backdrop-blur">
            <MapPinIcon className="h-3.5 w-3.5" /> {siteConfig.region}
          </p>
          <h1 className="animate-fade-up mt-6 font-serif text-[2.6rem] leading-[1.05] tracking-tight [animation-delay:.1s] sm:text-6xl lg:text-7xl">
            Seu próximo imóvel começa com a <em className="font-normal italic text-gold-300">escolha certa.</em>
          </h1>
          <p className="animate-fade-up mt-5 max-w-xl text-[15px] leading-relaxed text-ivory-100/85 [animation-delay:.2s] sm:text-lg">
            Encontre a casa ideal ou venda seu imóvel com uma estratégia de divulgação e atendimento profissional em Itanhaém e região.
          </p>

          <div className="animate-fade-up mt-7 flex items-center gap-4 [animation-delay:.3s]">
            <span className="gold-rule" />
            <p className="text-sm leading-snug">
              <span className="block font-serif text-lg text-ivory-50">{siteConfig.name}</span>
              <span className="text-ivory-100/70">{siteConfig.role} | {siteConfig.creci}</span>
            </p>
          </div>

          <div className="animate-fade-up mt-8 grid gap-3 [animation-delay:.4s] sm:grid-cols-2">
            <OpenFormButton kind="buy" className={buttonClass("gold", "w-full")}>
              <KeyIcon className="h-5 w-5" /> Quero comprar um imóvel
            </OpenFormButton>
            <OpenFormButton kind="sell" className={buttonClass("outline-light", "w-full")}>
              <HomeIcon className="h-5 w-5" /> Quero vender minha casa
            </OpenFormButton>
          </div>
          <p className="mt-4 text-xs text-ivory-100/50">Imagem meramente ilustrativa.</p>
        </div>
      </div>
    </section>
  );
}
