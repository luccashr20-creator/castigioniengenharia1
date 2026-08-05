import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const tactic = localFont({
  src: [
    { path: "./fonts/TacticSansExd-Bld.otf", weight: "700", style: "normal" },
    { path: "./fonts/TacticSansExd-Blk.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-tactic",
  display: "swap",
});

const gotham = localFont({
  src: [
    { path: "./fonts/Gotham-Book.otf", weight: "400", style: "normal" },
    { path: "./fonts/Gotham-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/Gotham-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-gotham",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Castigioni Pré-Fabricado | Engenharia e Construção Sólida",
  description:
    "Há mais de 25 anos desenvolvendo sistemas construtivos e soluções estruturais de alta performance. Estruturas metálicas, pré-fabricados e engenharia em Marialva, PR.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${tactic.variable} ${gotham.variable} font-body bg-bg text-ink`}>
        {children}
      </body>
    </html>
  );
}
