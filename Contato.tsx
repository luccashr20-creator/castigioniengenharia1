export default function Contato() {
  return (
    <section id="contato" className="py-24 px-6 bg-ink text-white">
      <div className="max-w-xl mx-auto text-center mb-14">
        <span className="eyebrow">Fale conosco</span>
        <h2 className="text-3xl md:text-4xl mt-5 mb-4 text-white">
          Vamos falar sobre o seu projeto
        </h2>
        <p className="text-white/65 font-body normal-case tracking-normal font-normal">
          Envie os detalhes da obra e retornamos com um orçamento claro,
          dividido por etapa.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-5 text-left mb-12">
          <div className="bg-white/5 border border-white/10 rounded-md p-6">
            <span className="eyebrow block mb-2.5">Telefone</span>
            <p className="text-white/85 text-[0.95rem] font-body normal-case tracking-normal font-normal">
              <a
                href="https://wa.me/5544991477010"
                className="border-b border-white/30 hover:border-accent hover:text-accent transition-colors duration-150"
              >
                (44) 99147-72010
              </a>
              <br />
              Luccas
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md p-6">
            <span className="eyebrow block mb-2.5">Telefone</span>
            <p className="text-white/85 text-[0.95rem] font-body normal-case tracking-normal font-normal">
              <a
                href="https://wa.me/5544988042002"
                className="border-b border-white/30 hover:border-accent hover:text-accent transition-colors duration-150"
              >
                (44) 98804-2002
              </a>
              <br />
              Thiago
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-md p-6">
            <span className="eyebrow block mb-2.5">Endereço</span>
            <p className="text-white/85 text-[0.95rem] font-body normal-case tracking-normal font-normal">
              Rua Massuo Yoshiy, 3594
              <br />
              Jardim Planalto — Marialva/PR
            </p>
          </div>
        </div>
        <div className="text-center">
          <a
            href="https://instagram.com/castigioniengenharia"
            className="btn-primary"
          >
            @castigioniengenharia
          </a>
        </div>
      </div>
    </section>
  );
}
