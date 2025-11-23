import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';

// Updated data with provided images and descriptions
const projects: Project[] = [
  {
    id: '1',
    title: "E-Commerce Platform",
    category: "Full Stack",
    image: "https://i.ibb.co.com/N6DnGbj8/Screenshot-2025-11-23-at-20-02-43-Google-Gemini.png",
    description: "A Ecommerce Website."
  },
  {
    id: '2',
    title: "SaaS Solution",
    category: "React / Next.js",
    image: "https://i.ibb.co.com/qYDbNchY/Screenshot-2025-11-23-at-20-03-47-Google-Gemini.png",
    description: "Saas tool website"
  },
  {
    id: '3',
    title: "Corporate Landing Page",
    category: "Frontend / UI",
    image: "https://i.ibb.co.com/XxSbbP7m/Screenshot-2025-11-23-at-20-05-32-Google-Gemini.png",
    description: "Landing page website"
  }
];

export const Portfolio: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="py-24 bg-background" id="portfolio">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold"
          >
            Selected <br /> Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-gray-400 max-w-md text-right mt-4 md:mt-0"
          >
            A collection of projects demonstrating expertise in Full Stack development and Modern UI design.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="relative group h-80 overflow-hidden rounded-sm"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-6 text-center">
                <h3 className="text-2xl font-bold font-serif mb-2 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-300 mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {project.description}
                </p>
                <span className="inline-block px-3 py-1 border border-white/40 rounded-full text-xs tracking-wider uppercase translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  {project.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};