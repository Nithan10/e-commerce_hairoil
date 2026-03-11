"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─────────────────────────────────────────────────────────────
   HAIR OIL PRODUCTS DATA
───────────────────────────────────────────────────────────── */
// Defining the Product type based on your data structure
export interface Product {
  id: number;
  name: string;
  tagline: string;
  price: string;
  originalPrice: string;
  ml: string;
  ingredients: string;
  benefit: string;
  badge: string | null;
  rating: number;
  reviews: number;
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Bhringraj Growth Oil",
    tagline: "Awakens Dormant Follicles",
    price: "₹1,499",
    originalPrice: "₹1,899",
    ml: "100ml",
    ingredients: "Bhringraj • Brahmi • Black Seed",
    benefit: "Reduces hair fall in 4 weeks",
    badge: "Bestseller",
    rating: 4.9,
    reviews: 2847,
    image: "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Amla Scalp Elixir",
    tagline: "Deep Root Nourishment",
    price: "₹1,299",
    originalPrice: "₹1,599",
    ml: "150ml",
    ingredients: "Amla • Coconut • Curry Leaf",
    benefit: "Intense scalp repair & cooling",
    badge: "New",
    rating: 4.7,
    reviews: 1203,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Neem Strength Blend",
    tagline: "Anti-Dandruff & Repair",
    price: "₹1,149",
    originalPrice: "₹1,449",
    ml: "100ml",
    ingredients: "Neem • Tulsi • Ashwagandha",
    benefit: "Clears scalp, adds body & shine",
    badge: null,
    rating: 4.8,
    reviews: 976,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Kumkumadi Lustre Oil",
    tagline: "Golden Radiance Formula",
    price: "₹1,699",
    originalPrice: "₹2,199",
    ml: "75ml",
    ingredients: "Saffron • Sesame • Rose Hip",
    benefit: "Lustrous shine & frizz control",
    badge: "Limited",
    rating: 5.0,
    reviews: 589,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Shikakai Repair Oil",
    tagline: "Protein-Rich Restoration",
    price: "₹999",
    originalPrice: "₹1,299",
    ml: "200ml",
    ingredients: "Shikakai • Reetha • Aloe Vera",
    benefit: "Strengthens & repairs breakage",
    badge: null,
    rating: 4.6,
    reviews: 1542,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Hibiscus Night Ritual",
    tagline: "Overnight Deep Repair",
    price: "₹1,349",
    originalPrice: "₹1,749",
    ml: "120ml",
    ingredients: "Hibiscus • Fenugreek • Castor",
    benefit: "Wake up to softer, denser hair",
    badge: "Fan Fav",
    rating: 4.8,
    reviews: 3210,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=800&auto=format&fit=crop",
  },
];

/* ─────────────────────────────────────────────────────────────
   STAR RATING
───────────────────────────────────────────────────────────── */
interface StarsProps {
  rating: number;
}

const Stars = ({ rating }: StarsProps) => (
  <div className="flex gap-0.5">
    {[1,2,3,4,5].map(i => (
      <svg key={i} width="10" height="10" viewBox="0 0 10 10">
        <path
          d="M5,0.5 L6.1,3.8 L9.5,3.8 L6.8,5.9 L7.9,9.2 L5,7.1 L2.1,9.2 L3.2,5.9 L0.5,3.8 L3.9,3.8Z"
          fill={i <= Math.floor(rating) ? "#d4af37" : i - 0.5 <= rating ? "url(#half)" : "rgba(212,175,55,0.2)"}
        />
      </svg>
    ))}
  </div>
);

/* ─────────────────────────────────────────────────────────────
   BADGE COLORS
───────────────────────────────────────────────────────────── */
const BADGE_STYLES: Record<string, { bg: string; color: string; border: string }> = {
  Bestseller: { bg: "rgba(212,175,55,0.15)", color: "#d4af37", border: "rgba(212,175,55,0.4)" },
  New:        { bg: "rgba(80,200,120,0.12)", color: "#5ac87a", border: "rgba(80,200,120,0.35)" },
  Limited:    { bg: "rgba(220,80,80,0.12)",  color: "#e06060", border: "rgba(220,80,80,0.35)" },
  "Fan Fav":  { bg: "rgba(150,100,220,0.12)",color: "#b07ee0", border: "rgba(150,100,220,0.35)" },
};

/* ─────────────────────────────────────────────────────────────
   DIVIDER
───────────────────────────────────────────────────────────── */
interface GoldDividerProps {
  className?: string;
}

const GoldDivider = ({ className = "" }: GoldDividerProps) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.5))" }}/>
    <svg width="12" height="12" viewBox="0 0 12 12">
      <path d="M6,0 L7.2,4.8 L12,6 L7.2,7.2 L6,12 L4.8,7.2 L0,6 L4.8,4.8Z" fill="rgba(212,175,55,0.7)"/>
    </svg>
    <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, rgba(212,175,55,0.5), transparent)" }}/>
  </div>
);

/* ─────────────────────────────────────────────────────────────
   TOAST NOTIFICATION
───────────────────────────────────────────────────────────── */
interface ToastProps {
  message: string;
  visible: boolean;
}

const Toast = ({ message, visible }: ToastProps) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full text-sm font-medium backdrop-blur-md"
        style={{
          background: "rgba(212,175,55,0.15)",
          border: "1px solid rgba(212,175,55,0.4)",
          color: "#d4af37",
          boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
        }}
      >
        ✓ {message}
      </motion.div>
    )}
  </AnimatePresence>
);

/* ─────────────────────────────────────────────────────────────
   PRODUCT CARD
───────────────────────────────────────────────────────────── */
interface ProductCardProps {
  product: Product;
  onAddToCart: (name: string) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const [adding, setAdding] = useState(false);
  const badge = product.badge ? BADGE_STYLES[product.badge] : null;

  const handleBuy = () => {
    setAdding(true);
    onAddToCart(product.name);
    setTimeout(() => setAdding(false), 1200);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }
      }}
      whileHover={{ y: -6, transition: { duration: 0.35, ease: "easeOut" } }}
      className="group relative flex flex-col rounded-2xl border overflow-hidden"
      style={{
        background: "linear-gradient(160deg, rgba(14,10,4,0.95) 0%, rgba(4,2,1,1) 100%)",
        borderColor: "rgba(212,175,55,0.14)",
        boxShadow: "0 12px 48px rgba(0,0,0,0.55)",
      }}
    >
      {/* Hover Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.09) 0%, transparent 65%)" }}
      />

      {/* Badge */}
      {badge && (
        <div className="absolute top-4 left-4 z-20 px-2.5 py-1 text-[9px] uppercase tracking-widest font-bold rounded-full border backdrop-blur-sm"
          style={{ background: badge.bg, color: badge.color, borderColor: badge.border }}>
          {product.badge}
        </div>
      )}

      {/* Volume pill */}
      <div className="absolute top-4 right-4 z-20 px-2.5 py-1 text-[9px] uppercase tracking-wider rounded-full border backdrop-blur-sm"
        style={{ background: "rgba(0,0,0,0.5)", color: "rgba(212,175,55,0.6)", borderColor: "rgba(212,175,55,0.15)" }}>
        {product.ml}
      </div>

      {/* Image Area */}
      <div className="relative w-full aspect-[4/3] overflow-hidden flex items-center justify-center"
        style={{ background: "radial-gradient(circle at 50% 60%, rgba(30,20,5,1) 0%, rgba(5,3,1,1) 100%)" }}>

        {/* Mandala bg */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-10 group-hover:opacity-25 transition-opacity duration-700"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='100' cy='100' r='90' fill='none' stroke='%23d4af37' stroke-width='0.8'/%3E%3Ccircle cx='100' cy='100' r='70' fill='none' stroke='%23d4af37' stroke-width='0.5'/%3E%3Ccircle cx='100' cy='100' r='50' fill='none' stroke='%23d4af37' stroke-width='0.5'/%3E%3Cline x1='10' y1='100' x2='190' y2='100' stroke='%23d4af37' stroke-width='0.3'/%3E%3Cline x1='100' y1='10' x2='100' y2='190' stroke='%23d4af37' stroke-width='0.3'/%3E%3C/svg%3E")`,
            backgroundSize: "70%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Product image */}
        <motion.div
          variants={{ hover: { scale: 1.07, y: -4 } }}
          whileHover="hover"
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-10 w-[72%] h-[72%] rounded-xl overflow-hidden"
          style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.9), 0 0 40px rgba(212,175,55,0.06)" }}
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 40px rgba(0,0,0,0.7)" }} />
          {/* Gold shimmer overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.08) 0%, transparent 60%)" }} />
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(4,2,1,1) 0%, transparent 100%)" }} />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-5 pt-4">

        {/* Tagline */}
        <div className="text-[9px] uppercase tracking-[0.25em] mb-1.5 font-medium"
          style={{ color: "rgba(212,175,55,0.55)" }}>
          {product.tagline}
        </div>

        {/* Name */}
        <h3 className="text-lg font-serif font-bold mb-1 group-hover:text-[#eed187] transition-colors duration-300"
          style={{ color: "rgba(225,200,148,0.92)", fontFamily: "'Georgia', serif" }}>
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <Stars rating={product.rating} />
          <span className="text-[10px]" style={{ color: "rgba(212,175,55,0.6)" }}>
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* Ingredients */}
        <div className="text-[10px] uppercase tracking-widest mb-3 font-light"
          style={{ color: "rgba(190,165,110,0.38)" }}>
          {product.ingredients}
        </div>

        {/* Benefit pill */}
        <div className="inline-flex self-start items-center gap-1.5 px-3 py-1.5 rounded-full mb-5 text-[10px]"
          style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.12)", color: "rgba(212,175,55,0.65)" }}>
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
            <circle cx="4" cy="4" r="3" fill="rgba(212,175,55,0.5)"/>
          </svg>
          {product.benefit}
        </div>

        <GoldDivider className="mb-4" />

        {/* Price + Buy Now */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-wide" style={{ color: "#d4af37", fontFamily: "'Georgia', serif" }}>
              {product.price}
            </span>
            <span className="text-[11px] line-through" style={{ color: "rgba(180,150,100,0.35)" }}>
              {product.originalPrice}
            </span>
          </div>

          <motion.button
            onClick={handleBuy}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="relative flex-1 max-w-[160px] h-11 rounded-xl font-semibold text-[12px] uppercase tracking-widest overflow-hidden transition-all duration-300"
            style={{
              background: adding
                ? "rgba(212,175,55,0.25)"
                : "linear-gradient(135deg, rgba(212,175,55,0.18) 0%, rgba(180,140,30,0.22) 100%)",
              border: "1px solid rgba(212,175,55,0.45)",
              color: adding ? "#eed187" : "#d4af37",
            }}
          >
            {/* Shimmer */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={false}
              animate={{ x: adding ? "120%" : "-120%" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              style={{
                background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.25), transparent)",
                skewX: "-20deg",
              }}
            />
            <span className="relative z-10">
              {adding ? "✓ Added" : "Buy Now"}
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

/* ─────────────────────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────────────────────── */
export default function Products() {
  const [toast, setToast] = useState({ visible: false, message: "" });

  const handleAddToCart = (name: string) => {
    setToast({ visible: true, message: `${name} added to cart` });
    setTimeout(() => setToast({ visible: false, message: "" }), 2500);
  };

  return (
    <section className="relative w-full py-24 px-6 md:px-12 bg-black overflow-hidden min-h-screen">

      {/* Grain */}
      <div className="absolute inset-0 pointer-events-none z-0"
        style={{
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px 180px",
        }}
      />

      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)", filter: "blur(40px)" }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(180,120,20,0.05) 0%, transparent 70%)", filter: "blur(40px)" }} />

      <div className="relative z-10 max-w-7xl mx-auto w-full">

        {/* ── Header ── */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] tracking-[0.4em] uppercase font-semibold mb-4"
            style={{ color: "rgba(212,175,55,0.65)" }}
          >
            Ancient Wisdom · Modern Ritual
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-wide mb-3"
            style={{
              background: "linear-gradient(135deg, #f6eaac 0%, #d4af37 44%, #9e7415 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontFamily: "'Georgia', serif",
            }}
          >
            Sacred Hair Oils
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-sm mb-8 max-w-md"
            style={{ color: "rgba(180,155,110,0.55)", fontFamily: "'Georgia', serif", fontStyle: "italic" }}
          >
            Cold-pressed. Ayurveda-rooted. Crafted with 5000-year-old botanical wisdom.
          </motion.p>

          <GoldDivider className="w-full max-w-[280px]" />
        </div>

        {/* ── Grid ── */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8"
        >
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </motion.div>

        {/* ── Footer CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center mt-16 gap-5"
        >
          <GoldDivider className="w-full max-w-[300px]" />
          <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "rgba(212,175,55,0.4)" }}>
            Free shipping on orders above ₹1,999
          </p>
          <motion.button
            whileHover={{ scale: 1.04, borderColor: "rgba(212,175,55,0.7)" }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300"
            style={{
              background: "transparent",
              border: "1px solid rgba(212,175,55,0.3)",
              color: "rgba(212,175,55,0.75)",
            }}
          >
            View Full Collection →
          </motion.button>
        </motion.div>

      </div>

      {/* Toast */}
      <Toast visible={toast.visible} message={toast.message} />
    </section>
  );
}