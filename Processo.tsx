import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Projetos",
    text: "Cálculos estruturais, detalhamento técnico, acompanhamento da obra e laudos técnicos.",
  },
  {
    n: "02",
    title: "Fabricação",
    text: "Produção própria de pilares, vigas, lajes e placas de fechamento sob rígido padrão de qualidade.",
  },
  {
    n: "03",
    title: "Fundação",
    text: "Execução in loco de sapatas diretas ou blocos tipo cálice, apoiados sobre tubulões ou estacas.",
  },
  {
    n: "04",
    title: "Montagem",
    text: "Logística otimizada e serviços de montagem de estruturas de concreto e metálicas.",
  },
];

export default function Processo() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-head justify-center">
          <span className="rule-line" />
          <span className="eyebrow">Controle total</span>
          <span className="rule-line" />
        </div>
        <h2 className="text-3xl md:text-4xl text-center max-w-lg mx-auto mb-12">
          Nossa solução end-to-end
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <Reveal key={s.n}>
              <div className="h-full bg-surface border border-line border-t-[3px] border-t-accent rounded-md p-7">
                <span className="font-display text-3xl text-line block mb-2">
                  {s.n}
                </span>
                <h3 className="text-base uppercase mb-2.5">{s.title}</h3>
                <p className="text-ink-soft text-sm font-body normal-case tracking-normal font-normal">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
