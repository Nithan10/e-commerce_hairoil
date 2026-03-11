"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navbar() {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Ingredients', path: '/ingredients' },
    { name: 'Results', path: '/results' },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    // CHANGED: Replaced "relative" with "sticky top-0" to fix the navbar to the top
    <nav className="sticky top-0 w-full h-[74px] flex items-center justify-between px-6 md:px-12 bg-[#000000] z-50">
      
      {/* ── Grain Overlay ── */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.028,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px 180px",
        }}
      />

      {/* ── Bottom Gold Gradient Rule ── */}
      <div className="absolute bottom-0 left-0 w-full h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, rgba(212,175,55,0.05), rgba(212,175,55,0.35), rgba(212,175,55,0.05))" }}
      />

      {/* ── Left Section: Logo ── */}
      <Link href="/" className="relative z-10 flex items-center gap-2">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="text-2xl md:text-3xl font-serif font-extrabold tracking-wide"
          style={{
            background: "linear-gradient(135deg, #f6eaac 0%, #d4af37 44%, #9e7415 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          ShiroVeda
        </motion.div>
      </Link>

      {/* ── Middle Section: Navigation Links ── */}
      <div className="hidden lg:flex items-center space-x-5 xl:space-x-8 relative z-10">
        {navLinks.map((link, index) => (
          <React.Fragment key={link.name}>
            <Link href={link.path} className="group relative flex flex-col items-center">
              <span className="text-[10px] xl:text-[11px] tracking-[0.18em] uppercase font-bold transition-colors duration-300"
                style={{ color: "#d4af37" }}>
                {link.name}
              </span>
              {/* Hover Underline Glow */}
              <motion.div 
                className="absolute -bottom-2 w-0 h-[2px] rounded-full opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-300"
                style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.8), transparent)", boxShadow: "0 0 8px rgba(212,175,55,0.5)" }}
              />
            </Link>
            
            {/* Diamond Separator */}
            {index < navLinks.length - 1 && (
              <svg width="4" height="4" viewBox="0 0 4 4" className="opacity-40">
                <rect width="4" height="4" fill="rgba(212,175,55,0.5)" transform="rotate(45 2 2)"/>
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* ── Right Section: Icons ── */}
      <div className="flex items-center space-x-5 xl:space-x-6 relative z-10">
        
        {/* Search Icon */}
        <motion.button whileHover={{ scale: 1.1, filter: "drop-shadow(0 0 8px rgba(212,175,55,0.5))" }} aria-label="Search">
          <svg className="w-[18px] h-[18px]" fill="none" stroke="rgba(212,175,55,0.85)" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </motion.button>
        
        {/* User Icon */}
        <motion.button whileHover={{ scale: 1.1, filter: "drop-shadow(0 0 8px rgba(212,175,55,0.5))" }} aria-label="Account">
          <svg className="w-[19px] h-[19px]" fill="none" stroke="rgba(212,175,55,0.85)" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
        </motion.button>
        
        {/* Cart Icon */}
        <motion.button whileHover={{ scale: 1.1 }} aria-label="Cart" className="relative group">
          <svg className="w-[19px] h-[19px] transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]" fill="none" stroke="rgba(212,175,55,0.85)" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          {/* Cart Badge */}
          <span className="absolute -top-[7px] -right-[8px] text-[9px] font-extrabold flex items-center justify-center w-[16px] h-[16px] rounded-full shadow-[0_2px_8px_rgba(212,175,55,0.4)]"
            style={{ 
              background: "linear-gradient(135deg, #dfa818 0%, #b06808 100%)",
              color: "#050300" 
            }}>
            0
          </span>
        </motion.button>
      </div>
      
    </nav>
  );
}