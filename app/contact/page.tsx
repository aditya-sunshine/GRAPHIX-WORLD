import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";
import ContactCTA from "@/components/sections/ContactCTA";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader 
          title="Contact Us" 
          subtitle="Ready to transform your brand? Get in touch with our team for a free consultation and custom quote." 
        />
        <div className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Info Side */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-clash font-bold text-primary mb-6">Our Office</h2>
                <p className="text-gray-500 text-lg leading-relaxed">
                  Main Road, Near Plaza Chowk, <br />
                  Ranchi, Jharkhand - 834001, India
                </p>
              </div>
              
              <div>
                <h2 className="text-3xl font-clash font-bold text-primary mb-6">Business Hours</h2>
                <div className="space-y-3 text-gray-500 text-lg">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span>Monday - Friday</span>
                    <span className="font-bold text-primary">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span>Saturday</span>
                    <span className="font-bold text-primary">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-accent-orange font-bold">Closed</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-clash font-bold text-primary mb-6">Direct Contact</h2>
                <div className="space-y-4">
                  <a href="tel:+919123456789" className="block text-2xl font-bold text-accent-orange hover:underline">
                    +91 91234 56789
                  </a>
                  <a href="mailto:contact@graphixworld.in" className="block text-xl text-gray-500 hover:text-primary transition-colors">
                    contact@graphixworld.in
                  </a>
                </div>
              </div>
            </div>

            {/* Form Placeholder / Map */}
            <div className="rounded-3xl overflow-hidden h-[500px] bg-secondary relative shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center text-center p-12">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-4">Find Us on Map</h3>
                  <p className="text-gray-500 mb-8">We are located in the heart of Ranchi city for easy access.</p>
                  <div className="w-full h-64 bg-gray-200 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300">
                    Map Integration Placeholder
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
