"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Flex Printing", "LED Signage", "3D Letters", "ACP Boards", "Branding", "Events"];

const projects = [
  {
    id: 1,
    title: "Premium ACP Cladding",
    category: "ACP Boards",
    image: "/homepage_images/project_1.webp",
  },
  {
    id: 2,
    title: "Illuminated LED Signage",
    category: "LED Signage",
    image: "/homepage_images/project_3.webp",
  },
  {
    id: 3,
    title: "Structural Event Setup",
    category: "Events",
    image: "/homepage_images/project_4.webp",
  },
  {
    id: 4,
    title: "Corporate Identity Design",
    category: "Branding",
    image: "/homepage_images/project_5.webp",
  },
  {
    id: 5,
    title: "3D Stainless Steel Letters",
    category: "3D Letters",
    image: "/homepage_images/project_6.webp",
  },
  {
    id: 6,
    title: "Large Format Flex Print",
    category: "Flex Printing",
    image: "/homepage_images/project_9.webp",
  },
];

export default function PortfolioGrid() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section className="py-24 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-clash font-bold text-primary mb-8"
          >
            Recent Projects
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold transition-all",
                  filter === cat 
                    ? "bg-accent-orange text-white shadow-lg shadow-accent-orange/30" 
                    : "bg-white text-gray-500 hover:bg-gray-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl aspect-[16/9]"
                onClick={() => setSelectedProject(project)}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-accent-orange font-bold text-sm mb-2 uppercase tracking-widest">
                    {project.category}
                  </span>
                  <h3 className="text-white text-2xl font-bold mb-4">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-white/80 font-semibold">
                    View Case Study <Search className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-primary/95 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <button className="absolute top-8 right-8 text-white hover:text-accent-orange">
              <X className="w-10 h-10" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative aspect-[16/9] lg:aspect-square">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="text-accent-orange font-bold mb-4 block">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-clash font-bold text-primary mb-6">
                    {selectedProject.title}
                  </h3>
                  <div className="space-y-6 text-gray-600 mb-8">
                    <p>
                      A comprehensive visual identity project delivered for a premium client in Ranchi. 
                      Focused on high visibility and brand consistency.
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-sm border-t border-gray-100 pt-6">
                      <div>
                        <span className="block font-bold text-primary">Timeline</span>
                        <span>2 Weeks</span>
                      </div>
                      <div>
                        <span className="block font-bold text-primary">Materials</span>
                        <span>High Grade ACP, LED</span>
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="bg-primary text-white text-center py-4 rounded-xl font-bold hover:bg-accent-orange transition-colors"
                  >
                    Discuss Similar Project
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

