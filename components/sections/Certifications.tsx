"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const certs = [
  { name: "Certificate of Trust", image: "/Certifications/Certificate-Of-Trust.jpg" },
  { name: "UDYAM", image: "/Certifications/UDYAM.jpg" },
];

export default function Certifications() {
  return (
    <section className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-clash font-bold text-primary mb-4"
          >
            Certified Excellence
          </motion.h2>
          <p className="text-gray-500">Recognized for our commitment to quality and business standards.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative bg-white p-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 max-w-[400px]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={cert.image}
                  alt={cert.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-bold text-primary">{cert.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
