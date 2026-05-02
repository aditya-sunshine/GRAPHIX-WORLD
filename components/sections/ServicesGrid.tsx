"use client";

import { motion } from "framer-motion";
import { 
  Printer, 
  Box, 
  Zap, 
  Layers, 
  Briefcase, 
  Calendar, 
  ArrowUpRight 
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Flex Printing & Banners",
    description: "High-impact banners and flex materials that grab attention and communicate your message effectively across any space.",
    icon: Printer,
    href: "/services/flex-printing"
  },
  {
    title: "3D Letters & Dimensional Signage",
    description: "Bold, dimensional lettering that elevates your brand presence. From building signs to illuminated displays.",
    icon: Box,
    href: "/services/3d-letters"
  },
  {
    title: "LED Signage & Digital Displays",
    description: "Modern LED solutions that command attention day and night. Perfect for retail, offices, and event spaces.",
    icon: Zap,
    href: "/services/led-signage"
  },
  {
    title: "ACP Boards & Composite Panels",
    description: "Durable, lightweight composite materials for professional, long-lasting brand installations.",
    icon: Layers,
    href: "/services/acp-boards"
  },
  {
    title: "Corporate Branding Solutions",
    description: "Complete branding packages for corporate offices including interior signage, logos, and professional implementation.",
    icon: Briefcase,
    href: "/services/corporate-branding"
  },
  {
    title: "Event Branding & Installations",
    description: "Temporary and semi-permanent installations for events, conferences, and special occasions. Fast turnaround guaranteed.",
    icon: Calendar,
    href: "/services/event-branding"
  }
];

export default function ServicesGrid() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent-orange font-bold tracking-widest uppercase text-sm block mb-4"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-clash font-bold text-primary mb-6"
          >
            Comprehensive Branding <br /> Solutions
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
            >
              <div className="mb-6 inline-flex p-3 rounded-xl bg-gray-50 text-primary group-hover:bg-accent-orange group-hover:text-white transition-colors">
                <service.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-primary group-hover:text-accent-orange transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-500 mb-8 flex-grow leading-relaxed">
                {service.description}
              </p>
              
              <Link 
                href={service.href}
                className="flex items-center gap-2 text-accent-orange font-bold group-hover:translate-x-1 transition-transform"
              >
                Learn More
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
