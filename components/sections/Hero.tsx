"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const badges = [
  "15+ Years of Excellence",
  "500+ Clients Served",
];

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-white">
      {/* Background Image - Clean & No Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/homepage_images/project_8.webp"
          alt="Premium Signage Showcase"
          fill
          className="object-cover opacity-15 grayscale-[0.5] contrast-[1.1]"
          priority
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          {badges.map((badge, i) => (
            <span
              key={i}
              className="flex items-center gap-2 bg-secondary/50 backdrop-blur-sm text-primary text-xs md:text-sm px-5 py-2.5 rounded-full border border-gray-100 font-semibold"
            >
              <CheckCircle2 className="w-4 h-4 text-accent-orange" />
              {badge}
            </span>
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-clash font-bold text-primary mb-8 leading-[1.05] tracking-tight"
        >
          Crafting <span className="text-accent-orange">Visual</span> <br />
          Identities That Matter
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-500 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Premium signage and branding solutions for Ranchi's most ambitious businesses. 
          We combine structural engineering with creative excellence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            href="/portfolio"
            className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-accent-orange transition-all hover:scale-105 shadow-2xl shadow-primary/20 group"
          >
            Explore Our Work
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto bg-white border-2 border-gray-200 text-primary px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:border-primary transition-all"
          >
            Start a Project
          </Link>
        </motion.div>
      </div>

      {/* Subtle bottom gradient for smoothness */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}
