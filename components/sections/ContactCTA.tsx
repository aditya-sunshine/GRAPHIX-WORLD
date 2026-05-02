"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, 
  Phone, 
  Send, 
  X, 
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const ctaOptions = [
  {
    id: "chat",
    title: "Chat With Us",
    description: "Talk to our AI specialist instantly for quick answers.",
    icon: MessageSquare,
    action: "Chat Now",
    color: "bg-blue-500",
  },
  {
    id: "call",
    title: "Call Us",
    description: "Available 9 AM - 6 PM IST for direct consultation.",
    icon: Phone,
    action: "+91 91234 56789",
    href: "tel:+919123456789",
    color: "bg-accent-orange",
  },
  {
    id: "whatsapp",
    title: "WhatsApp",
    description: "Send us a quick message on WhatsApp for fast response.",
    icon: () => (
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    action: "WhatsApp Us",
    href: "https://wa.me/919123456789?text=Hi! I'm interested in your signage services.",
    color: "bg-[#25D366]",
  },
  {
    id: "form",
    title: "Send Inquiry",
    description: "Fill out our form and we'll respond within 1 hour.",
    icon: Send,
    action: "Open Form",
    color: "bg-primary",
  },
];

export default function ContactCTA() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsFormOpen(false);
    }, 3000);
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-clash font-bold text-primary mb-4"
          >
            Ready to Elevate Your Brand?
          </motion.h2>
          <p className="text-gray-500">Choose how you'd like to connect with our experts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ctaOptions.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-secondary p-8 rounded-3xl border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3",
                option.color
              )}>
                {typeof option.icon === "function" ? <option.icon /> : <option.icon className="w-8 h-8" />}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{option.title}</h3>
              <p className="text-gray-500 text-sm mb-8 flex-grow leading-relaxed">
                {option.description}
              </p>
              
              {option.href ? (
                <a
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full py-4 px-6 bg-white rounded-xl font-bold text-primary hover:bg-primary hover:text-white transition-all group/btn"
                >
                  {option.action}
                  <ChevronRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                </a>
              ) : (
                <button
                  onClick={() => option.id === "form" ? setIsFormOpen(true) : null}
                  className="flex items-center justify-between w-full py-4 px-6 bg-white rounded-xl font-bold text-primary hover:bg-primary hover:text-white transition-all group/btn"
                >
                  {option.action}
                  <ChevronRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-primary/95 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 md:p-12 relative"
            >
              <button 
                onClick={() => setIsFormOpen(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-primary"
              >
                <X className="w-8 h-8" />
              </button>

              {isSubmitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="w-20 h-20 text-accent-lime mx-auto mb-6" />
                  <h3 className="text-3xl font-clash font-bold text-primary mb-4">Inquiry Received!</h3>
                  <p className="text-gray-500">
                    Thank you for reaching out. Our specialist will contact you <br /> within 1 hour.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-clash font-bold text-primary mb-2">Get a Free Quote</h3>
                  <p className="text-gray-500 mb-8">Fill out the details below and we'll get back to you.</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        required
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-6 py-4 bg-secondary rounded-xl border border-gray-100 focus:border-accent-orange outline-none transition-all"
                      />
                      <input
                        required
                        type="email"
                        placeholder="Email Address"
                        className="w-full px-6 py-4 bg-secondary rounded-xl border border-gray-100 focus:border-accent-orange outline-none transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        required
                        type="tel"
                        placeholder="Phone Number"
                        className="w-full px-6 py-4 bg-secondary rounded-xl border border-gray-100 focus:border-accent-orange outline-none transition-all"
                      />
                      <select className="w-full px-6 py-4 bg-secondary rounded-xl border border-gray-100 focus:border-accent-orange outline-none transition-all appearance-none">
                        <option>Service Interested In</option>
                        <option>3D Letters & Signage</option>
                        <option>LED Signage</option>
                        <option>Flex Printing</option>
                        <option>Corporate Branding</option>
                        <option>Event Branding</option>
                      </select>
                    </div>
                    <textarea
                      placeholder="Project Details (Optional)"
                      rows={4}
                      className="w-full px-6 py-4 bg-secondary rounded-xl border border-gray-100 focus:border-accent-orange outline-none transition-all"
                    ></textarea>
                    
                    <button
                      type="submit"
                      className="w-full py-5 bg-accent-orange text-white rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl shadow-accent-orange/20"
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
