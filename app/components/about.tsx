"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';

export default function About() {
  // Explicitly typing as 'Variants' fixes the TypeScript ease string error
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const pillars = [
    {
      title: "Ancient Wisdom",
      description: "Rooted in 5,000-year-old Ayurvedic texts, we source only the most potent, historically proven botanicals for scalp health.",
      icon: (
        <svg className="w-6 h-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      title: "Modern Extraction",
      description: "We utilize advanced cold-pressing technology to ensure that the delicate molecular structure of our herbs remains 100% intact.",
      icon: (
        <svg className="w-6 h-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: "Absolute Purity",
      description: "Zero parabens, zero sulfates, and zero synthetic fragrances. Just raw, unadulterated nature working in harmony with your biology.",
      icon: (
        <svg className="w-6 h-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative w-full py-24 px-6 md:px-12 bg-black overflow-hidden flex flex-col justify-center min-h-screen">
      
      {/* ── Background Glow Effects ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-[radial-gradient(ellipse_at_center,#d4af37_0%,transparent_50%)] opacity-[0.07] pointer-events-none blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        
        {/* ── Story Header (Center Aligned) ── */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
            className="text-sm tracking-[0.3em] uppercase font-bold mb-4 text-[#d4af37]"
          >
            Our Philosophy
          </motion.h2>
          
          <motion.h3 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold tracking-wide mb-8 text-white leading-tight"
          >
            Where Ancient Secrets <br className="hidden md:block" />
            <span style={{
              background: "linear-gradient(135deg, #f6eaac 0%, #d4af37 50%, #9e7415 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Meet Clinical Science.
            </span>
          </motion.h3>

          <motion.p 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
            className="text-gray-300 text-base md:text-lg leading-relaxed mb-6"
          >
            ShiroVeda was born out of a simple, undeniable truth: nature has always held the blueprint for perfect hair. For centuries, Ayurvedic masters understood the exact botanical ratios required to awaken dormant follicles and restore scalp vitality.
          </motion.p>
          
          <motion.p 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
            className="text-gray-400 text-sm md:text-base leading-relaxed"
          >
            We didn't invent these formulas; we perfected their delivery. By combining hyper-pure, ethically sourced Indian herbs with modern cold-extraction technology, we created a serum that honors tradition while delivering measurable, clinical results.
          </motion.p>
        </div>

        {/* ── The 3 Pillars Grid ── */}
        <motion.div 
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index} 
              variants={fadeUpVariant}
              className="group relative p-8 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/30 transition-all duration-500 overflow-hidden"
            >
              {/* Subtle hover glow inside the card */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-[50px] group-hover:bg-[#d4af37]/20 transition-colors duration-700 pointer-events-none -translate-y-1/2 translate-x-1/2" />
              
              <div className="w-14 h-14 rounded-full bg-[#111111] border border-[#d4af37]/20 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500">
                {pillar.icon}
              </div>
              
              <h4 className="text-xl font-serif font-bold text-white mb-3 group-hover:text-[#f6eaac] transition-colors duration-300">
                {pillar.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Bottom Signature/Promise ── */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
          className="mt-20 pt-10 border-t border-white/10 text-center flex flex-col items-center"
        >
          <p className="text-[#d4af37] text-xs uppercase tracking-[0.2em] font-bold mb-2">Our Promise</p>
          <p className="text-gray-300 font-serif italic text-lg md:text-xl max-w-xl">
            "We believe that true luxury is transparency. What is on the label is exactly what is in the bottle. Nothing more, nothing less."
          </p>
        </motion.div>

      </div>
    </section>
  );
}