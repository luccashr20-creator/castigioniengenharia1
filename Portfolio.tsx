import Image from "next/image";
import Reveal from "./Reveal";

type Project = {
  img: string;
  alt: string;
  tag: string;
  title: string;
  text: string;
};

const setores: { name: string; projects: Project[] }[] = [
  {
    name: "Setor Agro — escala e robustez",
    projects: [
      {
        img: "/images/proj-lar.jpg",
        alt: "Lar Cooperativa Agroindustrial - Matelândia/PR",
        tag: "Matelândia, PR",
        title: "Lar Cooperativa Agroindustrial",
        text: "Projeto de altíssima escala estrutural para suportar volumes colossais de grãos e maquinário pesado.",
      },
      {
        img: "/images/proj-cvale.jpg",
        alt: "CVale Cooperativa Agroindustrial - Ponta Porã/PR",
        tag: "Ponta Porã, PR",
        title: "CVale Cooperativa Agroindustrial",
        text: "Foco absoluto em resistência estrutural e durabilidade contra agentes orgânicos e químicos do setor.",
      },
    ],
  },
  {
    name: "Setor Industrial — logística e vãos livres",
    projects: [
      {
        img: "/images/proj-nagoya.jpg",
        alt: "Nagoya Outlet - Pedreira/SP",
        tag: "Pedreira, SP",
        title: "Nagoya Outlet",
        text: "Engenharia focada em máxima agilidade de execução e otimização do espaço útil interno.",
      },
      {
        img: "/images/proj-megaperfil.jpg",
        alt: "Mega Perfil Indústria - Corbélia/PR",
        tag: "Corbélia, PR",
        title: "Mega Perfil Indústria",
        text: "Arquitetura industrial otimizada para acomodar layouts logísticos complexos e alto fluxo de maquinário.",
      },
    ],
  },
  {
    name: "Setor Comercial e Esportivo — arquitetura dinâmica",
    projects: [
      {
        img: "/images/proj-skyfit.jpg",
        alt: "Academia Skyfit - Maringá/PR",
        tag: "Maringá, PR · 2.500 m²",
        title: "Academia Skyfit",
        text: "Estruturas modulares que acomodam designs arquitetônicos modernos e grandes fluxos de pessoas.",
      },
      {
        img: "/images/proj-arena.jpg",
        alt: "Arena Cláudio Petrycoski - Pato Branco/PR",
        tag: "Pato Branco, PR · 8.000 m²",
        title: "Arena Cláudio Petrycoski",
        text: "Solução de grande porte garantindo segurança e conforto para complexos esportivos.",
      },
    ],
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-head justify-center">
          <span className="rule-line" />
          <span className="eyebrow">A obra pronta</span>
          <span className="rule-line" />
        </div>
        <h2 className="text-3xl md:text-4xl text-center max-w-lg mx-auto mb-2">
          Portfólio
        </h2>
        <p className="text-center max-w-xl mx-auto mb-14 text-ink-soft font-body normal-case tracking-normal font-normal">
          Nosso portfólio prova a tese da nossa engenharia através de três
          setores fundamentais.
        </p>

        {setores.map((setor, i) => (
          <div key={setor.name} className={i > 0 ? "mt-14" : ""}>
            <h3 className="font-body font-bold normal-case tracking-normal text-[1.05rem] text-ink mb-5 pl-4 border-l-[3px] border-accent">
              {setor.name}
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {setor.projects.map((p) => (
                <Reveal key={p.title}>
                  <div className="h-full border border-line rounded-md overflow-hidden bg-surface transition-all duration-200 ease-out hover:border-accent hover:shadow-[0_10px_26px_rgba(28,28,28,0.08)] group">
                    <div className="relative h-52 bg-ink overflow-hidden">
                      <Image
                        src={p.img}
                        alt={p.alt}
                        fill
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-7">
                      <span className="block text-accent font-bold text-xs tracking-wider uppercase mb-2.5">
                        {p.tag}
                      </span>
                      <h3 className="text-lg mb-2 normal-case tracking-normal font-display font-black">
                        {p.title}
                      </h3>
                      <p className="text-ink-soft text-sm font-body normal-case tracking-normal font-normal">
                        {p.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
