import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60 border-t border-white/10 py-8 px-6 flex items-center justify-between flex-wrap gap-4">
      <Image
        src="/images/logo-branca.png"
        alt="Castigioni Pré-Fabricado"
        width={110}
        height={28}
        className="h-7 w-auto opacity-90"
      />
      <span className="text-sm font-body normal-case tracking-normal font-normal">
        © {new Date().getFullYear()} Castigioni Pré-Fabricado — Marialva/PR
      </span>
    </footer>
  );
}
