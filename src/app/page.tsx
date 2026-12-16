import { JsonLd } from "@/components/JsonLd";
import { AboutHow } from "@/components/sections/AboutHow";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Faq } from "@/components/sections/Closing";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { LeadForm } from "@/components/sections/LeadForm";
import { LiveDemo } from "@/components/sections/LiveDemo";
import { Project } from "@/components/sections/Project";
import { Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <BeforeAfter />
        <Services />
        <LiveDemo />
        <Project />
        <AboutHow />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
      <JsonLd />
    </>
  );
}
