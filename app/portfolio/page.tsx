import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";
import PortfolioGrid from "@/components/sections/PortfolioGrid";
import ContactCTA from "@/components/sections/ContactCTA";

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="Portfolio" 
          subtitle="Explore our gallery of successfully delivered projects, from large-scale LED signage to intricate corporate branding." 
        />
        <PortfolioGrid />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
