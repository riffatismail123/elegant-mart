"use client";

import { motion } from "framer-motion";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-[#1a1a1a] border border-white/5 rounded-2xl overflow-hidden"
    >
      <img src={product.image} alt={product.name} className="h-80 w-full object-cover" />
      <div className="p-6">
        <h2 className="text-xl font-bold">{product.name}</h2>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-teal-400">Rs. {product.price.toLocaleString()}</span>
          <button 
            onClick={() => addToCart(product)}
            className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm hover:bg-teal-500 hover:text-white transition-all"
          >
            Add To Bag
          </button>
        </div>
      </div>
    </motion.div>
  );
}