import { siteConfig } from "@/config/site";
import { buttonClass } from "@/components/Button";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import { OpenFormButton } from "@/components/forms/LeadModal";
import { Reveal } from "@/components/Reveal";
import { SmartImage } from "@/components/SmartImage";

const points = ["Orçamento", "Localização desejada", "Seus objetivos"];

export function Buy() {
  return (
    <section id="comprar" className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SmartImage src={siteConfig.images.buy} alt="Imagem ilustrativa de sala de estar ampla e iluminada" fill sizes="(min-width:1024px) 50vw, 100vw" wrapperClassName="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-[28px]" />
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow">Para quem deseja comprar</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Encontre uma casa que combine com você.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-stone-600">
            Estou aqui para ajudar você a encontrar o imóvel ideal, considerando seu orçamento, localização desejada e objetivos.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-forest-900">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gold-400/15 text-gold-600"><CheckIcon className="h-4 w-4" /></span>
                {p}
              </li>
            ))}
          </ul>
          <OpenFormButton kind="buy" className={buttonClass("forest", "mt-9 w-full sm:w-auto")}>
            Encontrar meu imóvel <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </OpenFormButton>
        </Reveal>
      </div>
    </section>
  );
}
