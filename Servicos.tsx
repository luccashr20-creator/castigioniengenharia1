import Reveal from "./Reveal";

const setores = [
  {
    title: "Agronegócio",
    text: "Estruturas robustas para estocagem e processamento de grande escala.",
  },
  {
    title: "Esportivos",
    text: "Grandes vãos livres estruturais para complexos poliesportivos.",
  },
  {
    title: "Industriais",
    text: "Barracões industriais desenhados para otimizar operações logísticas e layout de fábricas.",
  },
  {
    title: "Construção civil",
    text: "Integração ágil e estruturalmente flexível para desenvolvimento urbano e loteamentos comerciais.",
  },
];

const lajes = [
  "Lajes treliçadas (H8, H12 e H16)",
  "Mini painéis (25 e 40)",
  "Laje alveolar",
  "Lajes protendidas",
];

const elementos = [
  "Escadas pré-fabricadas — fabricação sob medida para rápida instalação",
  "Pilares pré-fabricados — fabricação em unidade fabril própria",
];

export default function Servicos() {
  return (
    <section id="servicos" className="py-24 px-6 bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto">
        <div className="section-head justify-center">
          <span className="rule-line" />
          <span className="eyebrow">O que fazemos</span>
          <span className="rule-line" />
        </div>
        <h2 className="text-3xl md:text-4xl text-center max-w-lg mx-auto mb-2">
          Especialista em estruturas metálicas
        </h2>
        <p className="text-center max-w-xl mx-auto mb-12 text-ink-soft font-body normal-case tracking-normal font-normal">
          Máxima versatilidade e rapidez na montagem para projetos de alta
          exigência.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {setores.map((s) => (
            <Reveal key={s.title}>
              <div className="relative overflow-hidden h-full bg-bg border border-line rounded-md p-9 transition-all duration-200 ease-out hover:border-accent hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(28,28,28,0.06)] group">
                <span className="absolute top-0 left-0 right-0 h-[3px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 ease-out" />
                <h3 className="text-[1.05rem] uppercase mb-3">{s.title}</h3>
                <p className="text-ink-soft text-[0.94rem] font-body normal-case tracking-normal font-normal">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 pt-12 border-t border-line grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-lg uppercase mb-4">Sistemas de lajes</h3>
            <ul className="list-none p-0">
              {lajes.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 py-2.5 border-b border-line text-ink-soft text-[0.92rem] font-body normal-case tracking-normal font-normal"
                >
                  <span className="absolute left-0 text-accent">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg uppercase mb-4">
              Elementos estruturais adicionais
            </h3>
            <ul className="list-none p-0">
              {elementos.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 py-2.5 border-b border-line text-ink-soft text-[0.92rem] font-body normal-case tracking-normal font-normal"
                >
                  <span className="absolute left-0 text-accent">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
