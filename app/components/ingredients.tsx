"use client";
import React from 'react';
import { motion, Variants } from 'framer-motion';

export default function Ingredients() {
  const ingredientsList = [
    {
      name: "Bhringraj",
      subtitle: "The King of Hair",
      description: "Awakens dormant follicles for accelerated hair growth and naturally prevents premature graying.",
    },
    {
      name: "Amla",
      subtitle: "Vitamin C Powerhouse",
      description: "Strengthens the hair shafts, adds natural shine, and creates a protective shield against damage.",
    },
    {
      name: "Rosemary",
      subtitle: "Scalp Stimulator",
      description: "Boosts circulation to the scalp, accelerating healthy hair growth and reducing split ends.",
    },
    {
      name: "Brahmi",
      subtitle: "The Calming Herb",
      description: "Reduces scalp inflammation and balances the roots for an optimal, revitalized environment.",
    }
  ];

  // Explicitly typed as Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  // Explicitly typed as Variants
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full py-24 px-6 md:px-12 bg-[#050505] min-h-screen flex items-center overflow-hidden">
      
      {/* ── Subtle Background Ambient Glow ── */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* ── Left Side: Text & Ingredient Cards (7 Columns) ── */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          
          {/* Header */}
          <div className="mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-sm tracking-[0.3em] uppercase font-bold mb-4"
              style={{ color: "#d4af37" }}
            >
              Nature's Alchemy
            </motion.h2>
            
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold tracking-wide mb-6"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #f6eaac 50%, #d4af37 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Pure, Potent Ingredients.
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl"
            >
              Every drop of ShiroVeda is crafted with hand-selected Ayurvedic herbs, cold-pressed to preserve their absolute purity and transformative power.
            </motion.p>
          </div>

          {/* Cards Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {ingredientsList.map((item, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="group relative p-6 rounded-2xl bg-[#0a0a0a] border border-[#1a1a1a] transition-all duration-500 hover:-translate-y-1 hover:border-[#d4af37]/40"
              >
                {/* Subtle top gold highlight on hover */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent group-hover:w-3/4 transition-all duration-500 opacity-0 group-hover:opacity-100 rounded-t-2xl" />

                <h4 className="text-xl font-serif font-bold text-white mb-1 group-hover:text-[#f6eaac] transition-colors duration-300">
                  {item.name}
                </h4>
                <p className="text-[10px] uppercase tracking-widest text-[#d4af37] mb-3 font-semibold">
                  {item.subtitle}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── Right Side: Framed Cinematic Video (5 Columns) ── */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:col-span-5 relative w-full"
        >
          {/* Outer Decorative Frame Glow */}
          <div className="absolute -inset-1 rounded-[2.5rem] blur-xl opacity-20 bg-gradient-to-br from-[#d4af37] via-transparent to-[#d4af37] animate-pulse pointer-events-none" />

          {/* Video Container */}
          <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden border border-[#d4af37]/30 shadow-[0_0_50px_rgba(212,175,55,0.1)] bg-black">
            
            {/* Corner Accents (Ayurvedic/Luxury aesthetic) */}
            <svg className="absolute top-4 left-4 w-6 h-6 text-[#d4af37]/60 z-10 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 3h6v6" />
            </svg>
            <svg className="absolute bottom-4 right-4 w-6 h-6 text-[#d4af37]/60 z-10 pointer-events-none transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 3h6v6" />
            </svg>

            <video
              autoPlay
              loop
              muted
              playsInline
              // object-cover is safe here because it's inside a structured container
              className="w-full h-full object-cover scale-105" 
            >
              <source src="/Realistic_Cinematic_Ingredient_Video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Inner frame shadow to give it depth */}
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] pointer-events-none" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}