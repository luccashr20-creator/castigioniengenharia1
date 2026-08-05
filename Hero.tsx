import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      <div
        className="absolute top-0 right-0 bottom-0 w-full md:w-[52%] opacity-35 md:opacity-100"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 25%)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 25%)",
        }}
      >
        <Image
          src="/images/hero-truss.jpg"
          alt="Estrutura metálica em construção"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/25" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24">
        <div className="max-w-xl">
          <span className="eyebrow inline-flex items-center gap-2 mb-7">
            — Engenharia &amp; Construção — Marialva, PR —
          </span>
          <h1 className="text-4xl md:text-5xl mb-6 text-white">
            Engenharia e
            <br />
            Construção <span className="text-accent">Sólida</span>.
          </h1>
          <p className="text-lg text-white/70 max-w-md mb-11 leading-relaxed normal-case font-body font-normal tracking-normal">
            Há mais de 25 anos desenvolvendo sistemas construtivos e soluções
            estruturais de alta performance.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a href="#contato" className="btn-primary">
              Solicitar orçamento
            </a>
            <a href="#portfolio" className="btn-outline-light">
              Ver projetos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
