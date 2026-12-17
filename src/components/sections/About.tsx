import Image from "next/image";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { buttonClass } from "@/components/Button";
import { WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const values = [
  { t: "Atendimento próximo", d: "Contato direto comigo, do início ao fim." },
  { t: "Estratégia", d: "Cada imóvel e cada cliente pedem uma abordagem própria." },
  { t: "Compromisso", d: "Transparência e responsabilidade em todas as etapas." },
];

export function About() {
  const { portrait } = siteConfig.images;
  return (
    <section id="sobre" className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[32px] border border-gold-400/50" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-br from-forest-800 to-forest-950">
              {portrait ? (
                <Image src={portrait} alt={`${siteConfig.name}, ${siteConfig.role}`} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center text-ivory-50">
                  <span className="font-serif text-7xl text-gold-300">GB</span>
                  <span className="mt-4 text-[11px] uppercase tracking-[0.3em] text-ivory-100/50">Espaço para foto profissional</span>
                </div>
              )}
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow">Quem vai te atender</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Atendimento próximo, estratégia e compromisso.</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-stone-600">
            Sou <strong className="font-semibold text-forest-900">{siteConfig.name}</strong>, corretor de imóveis em {siteConfig.region}, atuando pela {siteConfig.agency}.
            Meu trabalho é tornar a compra ou a venda da sua casa um processo seguro, organizado e tranquilo — com atendimento personalizado e
            atenção a cada detalhe.
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.t} className="border-t border-gold-400/50 pt-4">
                <dt className="font-serif text-lg text-forest-900">{v.t}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-stone-500">{v.d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={buildWhatsAppUrl(siteConfig.defaultMessage)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline-dark")}>
              <WhatsAppIcon className="h-5 w-5" /> Conversar comigo
            </a>
            <span className="text-xs uppercase tracking-[0.2em] text-stone-500">{siteConfig.creci}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
