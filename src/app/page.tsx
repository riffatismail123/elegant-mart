"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
      {/* Animated Background Wallpaper/Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-br from-purple-900/40 via-black to-blue-900/40" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070')] bg-cover bg-center opacity-50" />
      </div>

      {/* Content Container */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center px-4 max-w-4xl"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="uppercase tracking-[0.3em] text-sm text-cyan-400 font-semibold mb-4 block"
        >
          Define Your Style
        </motion.span>

       <h1 className="text-6xl md:text-8xl font-black mb-6 py-2 leading-tight tracking-tighter bg-clip-text text-transparent bg-linear-to-r from-blue-600 via-pink-400 to-yellow-500 drop-shadow-sm">
  Riffat Elegant Mart
</h1>

        <p className="text-lg md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
          Experience the pinnacle of fashion. From <span className="text-white font-semibold">bespoke tailoring</span> to <span className="text-white font-semibold">elite footwear</span>, we dress the icons of tomorrow.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-6">
          {[
            { name: "Shop Men", href: "/men", color: "from-blue-600 to-cyan-500" },
            { name: "Shop Women", href: "/women", color: "from-pink-600 to-rose-500" },
            { name: "Shop Kids", href: "/kids", color: "from-amber-500 to-orange-400" }
          ].map((category, index) => (
            <motion.div
              key={category.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <Link
                href={category.href}
                className={`group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-linear-to-r ${category.color} rounded-full hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]`}
              >
                {category.name}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Trust Indicator */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12 text-gray-400 text-medium italic"
        >
          Join 50,000+ stylish customers worldwide. Free shipping on orders over $100.
        </motion.p>
      </motion.div>
    </div>
  );
}