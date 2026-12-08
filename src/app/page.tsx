import { About } from "@/components/About";
import { BrandStatement } from "@/components/BrandStatement";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Locations } from "@/components/Locations";
import { Services } from "@/components/Services";
import { ValueProposition } from "@/components/ValueProposition";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BrandStatement />
        <Services />
        <ValueProposition />
        <About />
        <Locations />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
