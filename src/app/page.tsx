import { LeadModalProvider } from "@/components/forms/LeadModal";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Buy } from "@/components/sections/Buy";
import { Sell } from "@/components/sections/Sell";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { About } from "@/components/sections/About";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <LeadModalProvider>
      <Header />
      <main>
        <Hero />
        <Buy />
        <Sell />
        <HowItWorks />
        <About />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </LeadModalProvider>
  );
}
