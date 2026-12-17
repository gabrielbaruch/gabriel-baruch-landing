import { buttonClass } from "@/components/Button";
import { HomeIcon, KeyIcon } from "@/components/Icons";
import { OpenFormButton } from "@/components/forms/LeadModal";
import { Reveal } from "@/components/Reveal";

export function FinalCta() {
  return (
    <section className="px-4 pb-20 sm:px-8 sm:pb-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-forest-900 px-6 py-16 text-center text-ivory-50 sm:px-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,184,122,.18),transparent_60%)]" aria-hidden />
        <p className="eyebrow relative !text-gold-400">Próximo passo</p>
        <h2 className="relative mx-auto mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">Vamos conversar sobre seu próximo negócio imobiliário?</h2>
        <div className="relative mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
          <OpenFormButton kind="buy" className={buttonClass("gold", "w-full")}>
            <KeyIcon className="h-5 w-5" /> Estou procurando uma casa
          </OpenFormButton>
          <OpenFormButton kind="sell" className={buttonClass("outline-light", "w-full")}>
            <HomeIcon className="h-5 w-5" /> Quero vender meu imóvel
          </OpenFormButton>
        </div>
      </Reveal>
    </section>
  );
}
