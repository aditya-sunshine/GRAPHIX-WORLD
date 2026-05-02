import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ContactCTA from "@/components/sections/ContactCTA";

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="Our Services" 
          subtitle="Comprehensive signage and branding solutions tailored to your business needs in Ranchi and Jharkhand." 
        />
        <ServicesGrid />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
