import Reveal from "./Reveal";

const pilares = [
  {
    n: "01",
    title: "Prazo",
    text: "Foco implacável no cumprimento de cronogramas e agilidade incomparável na execução dos serviços.",
  },
  {
    n: "02",
    title: "Orçamentos precisos",
    text: "Métodos econômicos que otimizam o investimento financeiro enquanto suportam os elementos mais críticos da obra.",
  },
  {
    n: "03",
    title: "Qualidade",
    text: "Durabilidade, regularidade dimensional, conformidade com normas internacionais e rastreabilidade total.",
  },
  {
    n: "04",
    title: "Sustentabilidade",
    text: "Menor desperdício no canteiro de obras e execução otimizada, reduzindo logística e emissões de CO2.",
  },
];

export default function Pilares() {
  return (
    <section className="py-24 px-6 bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto">
        <div className="section-head justify-center">
          <span className="rule-line" />
          <span className="eyebrow">Como trabalhamos</span>
          <span className="rule-line" />
        </div>
        <h2 className="text-3xl md:text-4xl text-center max-w-lg mx-auto mb-12">
          Os 4 pilares da nossa engenharia
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pilares.map((p) => (
            <Reveal key={p.n}>
              <div className="h-full bg-bg border border-line rounded-md p-8 transition-all duration-200 ease-out hover:border-accent hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(28,28,28,0.06)]">
                <span className="font-display text-xl text-accent block mb-3">
                  {p.n}
                </span>
                <h3 className="text-base uppercase mb-2.5">{p.title}</h3>
                <p className="text-ink-soft text-sm font-body normal-case tracking-normal font-normal">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
