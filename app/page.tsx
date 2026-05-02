import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import PortfolioGrid from "@/components/sections/PortfolioGrid";
import Certifications from "@/components/sections/Certifications";
import Testimonials from "@/components/sections/Testimonials";
import ContactCTA from "@/components/sections/ContactCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ServicesGrid />
      <Certifications />
      <PortfolioGrid />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </main>
  );
}
