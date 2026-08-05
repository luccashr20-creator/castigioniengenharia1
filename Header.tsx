import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-bg/90 backdrop-blur-md border-b border-line">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <Link href="#top" className="flex items-center gap-3">
          <Image
            src="/images/logo-preta.png"
            alt="Castigioni Pré-Fabricado"
            width={160}
            height={44}
            className="h-11 w-auto"
            priority
          />
        </Link>
        <div className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[0.85rem] font-bold tracking-wide py-1 group"
            >
              {l.label}
              <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 ease-out" />
            </a>
          ))}
        </div>
        <a href="#contato" className="btn-primary">
          Solicitar orçamento
        </a>
      </nav>
    </header>
  );
}
