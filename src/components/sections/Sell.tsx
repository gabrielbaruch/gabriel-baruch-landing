import { siteConfig } from "@/config/site";
import { buttonClass } from "@/components/Button";
import { ArrowIcon } from "@/components/Icons";
import { OpenFormButton } from "@/components/forms/LeadModal";
import { Reveal } from "@/components/Reveal";
import { SmartImage } from "@/components/SmartImage";

const benefits = [
  { t: "Divulgação estratégica do imóvel", d: "Seu imóvel apresentado nos canais certos, para o público certo." },
  { t: "Apresentação profissional", d: "Cuidado com a forma como sua casa é mostrada desde o primeiro contato." },
  { t: "Atendimento aos interessados", d: "Eu recebo e respondo os contatos, para você não perder tempo." },
  { t: "Qualificação de potenciais compradores", d: "Visitas com pessoas que realmente têm perfil para o imóvel." },
  { t: "Acompanhamento durante a negociação", d: "Suporte em cada etapa, da proposta ao fechamento." },
];

export function Sell() {
  return (
    <section id="vender" className="relative overflow-hidden bg-forest-950 py-20 text-ivory-50 sm:py-28">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-gold-400/10 blur-3xl" aria-hidden />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow !text-gold-400">Para proprietários</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">
              Tem uma casa <em className="italic text-gold-300">para vender?</em>
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-ivory-100/75">
              Seu imóvel merece uma divulgação estratégica e uma apresentação profissional para alcançar potenciais compradores.
            </p>
            <SmartImage src={siteConfig.images.sell} alt="Imagem ilustrativa de fachada de casa moderna" fill sizes="(min-width:1024px) 45vw, 100vw" wrapperClassName="mt-10 hidden aspect-[16/10] rounded-[28px] ring-1 ring-gold-400/20 lg:block" />
          </Reveal>

          <Reveal delay={100}>
            <ol className="divide-y divide-white/10 rounded-[28px] border border-white/10 bg-white/[.03] p-2 backdrop-blur">
              {benefits.map((b, i) => (
                <li key={b.t} className="flex gap-5 p-5">
                  <span className="font-serif text-2xl text-gold-400">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium text-ivory-50">{b.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ivory-100/60">{b.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <OpenFormButton kind="sell" className={buttonClass("gold", "mt-8 w-full")}>
              Quero anunciar minha casa <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </OpenFormButton>
            <p className="mt-3 text-center text-xs text-ivory-100/50">Sem compromisso. Conversamos primeiro pelo WhatsApp.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
