"use client";

import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { Product } from "@/types/product";

interface Props {
  title: string;
  description: string;
  products: Product[];
  bannerGradient: string;
}

export default function CategoryLayout({ title, description, products, bannerGradient }: Props) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-20">
      {/* Dynamic Header */}
      <div className={`w-full py-24 px-6 text-center bg-linear-to-b ${bannerGradient} to-[#0a0a0a]`}>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-6xl md:text-8xl font-serif font-black mb-6 uppercase tracking-tight text-white"
        >
          {title}
        </motion.h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg md:text-xl italic font-light">
          {description}
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-32 -mt-12">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}