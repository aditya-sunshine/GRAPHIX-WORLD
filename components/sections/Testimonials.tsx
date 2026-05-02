"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "CEO, Ranchi Retail Group",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    text: "Graphix World transformed our storefront. Their attention to detail in the 3D LED signage was remarkable. We've seen a significant increase in foot traffic since the installation.",
    rating: 5,
  },
  {
    name: "Priya Varma",
    role: "Marketing Head, Elite Events",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    text: "Working with the team for our annual corporate conference was a breeze. They delivered high-quality event branding under extremely tight deadlines. Highly recommended!",
    rating: 5,
  },
  {
    name: "Amit Das",
    role: "Proprietor, Das Automobiles",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    text: "The ACP board installation they did for our showroom is top-notch. Durable, stylish, and exactly what we envisioned. Their post-installation support is also excellent.",
    rating: 4,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-clash font-bold text-white mb-4"
          >
            What Our Clients Say
          </motion.h2>
          <p className="text-white/60">Trusted by 500+ businesses across Jharkhand</p>
        </div>

        <div className="relative">
          <div className="flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12 text-center"
              >
                <div className="flex justify-center mb-8">
                  <Quote className="w-12 h-12 text-accent-orange opacity-50" />
                </div>
                
                <p className="text-xl md:text-2xl text-white font-medium mb-8 italic leading-relaxed">
                  "{testimonials[current].text}"
                </p>

                <div className="flex flex-col items-center">
                  <div className="relative w-20 h-20 mb-4 rounded-full overflow-hidden border-2 border-accent-orange p-1">
                    <Image
                      src={testimonials[current].image}
                      alt={testimonials[current].name}
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>
                  <h4 className="text-white font-bold text-lg">{testimonials[current].name}</h4>
                  <span className="text-white/50 text-sm mb-4">{testimonials[current].role}</span>
                  
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-5 h-5",
                          i < testimonials[current].rating ? "text-accent-orange fill-accent-orange" : "text-white/20"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="p-3 rounded-full bg-white/10 text-white hover:bg-accent-orange transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
              className="p-3 rounded-full bg-white/10 text-white hover:bg-accent-orange transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          
          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  "h-1.5 transition-all duration-300 rounded-full",
                  current === i ? "w-8 bg-accent-orange" : "w-2 bg-white/20"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

