import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Sobre from "@/components/Sobre";
import Pilares from "@/components/Pilares";
import Processo from "@/components/Processo";
import Servicos from "@/components/Servicos";
import Portfolio from "@/components/Portfolio";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Sobre />
      <Pilares />
      <Processo />
      <Servicos />
      <Portfolio />
      <Contato />
      <Footer />
    </>
  );
}
