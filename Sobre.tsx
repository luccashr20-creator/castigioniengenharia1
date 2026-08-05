import Reveal from "./Reveal";

const stats = [
  {
    n: "25 Anos",
    c: "Aliando tecnologia e experiência na concepção de sistemas construtivos",
  },
  { n: "ART", c: "Responsabilidade técnica em cada projeto executado" },
  { n: "PR", c: "Atuação em Marialva e região de Maringá" },
];

export default function Sobre() {
  return (
    <section id="sobre" className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-16 items-start">
        <Reveal>
          <div className="section-head">
            <span className="rule" />
            <span className="eyebrow">Sobre a Castigioni</span>
          </div>
          <h2 className="text-3xl md:text-4xl mb-6">
            Do cálculo estrutural à obra entregue.
          </h2>
          <p className="text-ink-soft mb-5 max-w-xl font-body normal-case tracking-normal font-normal">
            A Castigioni Pré-Fabricado projeta, orça e executa estruturas
            metálicas, galpões industriais e comerciais, coberturas
            residenciais e recuperação estrutural, sempre com responsabilidade
            técnica própria.
          </p>
          <p className="text-ink-soft max-w-xl font-body normal-case tracking-normal font-normal">
            Acompanhamos cada obra da planta ao último parafuso — traduzindo
            cálculo em prazo, material e execução em que o cliente pode
            confiar.
          </p>
        </Reveal>
        <Reveal>
          <div className="flex flex-row flex-wrap gap-10 border-t-2 border-accent pt-8 md:flex-col md:gap-8 md:border-t-0 md:border-l-2 md:pl-9 md:pt-0">
            {stats.map((s) => (
              <div key={s.n}>
                <div className="font-display text-3xl">{s.n}</div>
                <div className="text-ink-soft text-sm mt-1.5 font-body normal-case tracking-normal font-normal">
                  {s.c}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
