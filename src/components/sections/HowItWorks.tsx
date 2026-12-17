import { Reveal } from "@/components/Reveal";

const steps = [
  { n: "01", t: "Entendimento", d: "Conhecer os objetivos do comprador ou proprietário." },
  { n: "02", t: "Estratégia", d: "Definir a melhor abordagem para encontrar compradores ou identificar imóveis adequados." },
  { n: "03", t: "Negociação", d: "Acompanhar o processo e oferecer suporte durante as etapas da negociação." },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-ivory-100 py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Como funciona meu trabalho</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Um processo claro, do primeiro contato ao fechamento.</h2>
        </Reveal>
        <div className="relative mt-14 grid gap-5 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent md:block" aria-hidden />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <article className="relative h-full rounded-[24px] border border-ivory-200 bg-ivory-50 p-8 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(8,32,26,.35)]">
                <span className="relative grid h-14 w-14 place-items-center rounded-full border border-gold-400/60 bg-ivory-50 font-serif text-xl text-gold-600">{s.n}</span>
                <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-forest-900">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-stone-600">{s.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
