"use client";

import { useState, useEffect } from "react";
import { Product, products as initialProducts } from "@/types/product";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminPage() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [statusMessage, setStatusMessage] = useState("");

  // Load from localStorage or fallback to default data
  useEffect(() => {
    const saved = localStorage.getItem("riffat_products");
    if (saved) {
      setProductList(JSON.parse(saved));
    } else {
      setProductList(initialProducts);
    }
  }, []);

  const deleteProduct = (id: number, name: string) => {
    const updated = productList.filter((p) => p.id !== id);
    setProductList(updated);
    localStorage.setItem("riffat_products", JSON.stringify(updated));
    
    // Show temporary success message
    setStatusMessage(`Removed: ${name}`);
    setTimeout(() => setStatusMessage(""), 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold italic">Inventory Manager</h1>
            <p className="text-gray-500 mt-2 italic">Control your store's digital shelf</p>
          </div>
          
          <AnimatePresence>
            {statusMessage && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-teal-900/50 text-teal-400 px-4 py-2 rounded-lg border border-teal-500/30 text-sm"
              >
                {statusMessage}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid gap-6">
          {productList.length > 0 ? (
            productList.map((product) => (
              <motion.div 
                layout
                key={product.id} 
                className="flex flex-col md:flex-row justify-between items-center bg-[#141414] p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all shadow-xl"
              >
                <div className="flex items-center gap-6 mb-4 md:mb-0 w-full">
                  {/* FIXED: Added alt attribute and layout sizing */}
                  <div className="relative w-20 h-20 shrink-0">
                    <img 
                      src={product.image} 
                      alt={`Inventory item: ${product.name}`} 
                      className="w-full h-full rounded-xl object-cover border border-white/10"
                    />
                  </div>
                  
                  <div className="grow">
                    <h2 className="text-xl font-bold text-gray-100">{product.name}</h2>
                    <div className="flex gap-4 mt-1">
                      <span className="text-teal-500 font-mono text-sm uppercase">{product.category}</span>
                      <span className="text-gray-500 text-sm">|</span>
                      <span className="text-gray-400 text-sm">Rs. {product.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 w-full md:w-auto">
                  <button 
                    onClick={() => deleteProduct(product.id, product.name)}
                    className="w-full md:w-auto bg-rose-950/30 text-rose-500 border border-rose-500/20 px-6 py-2.5 rounded-xl font-bold hover:bg-rose-600 hover:text-white transition-all text-sm"
                  >
                    Delete Item
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-[#111] rounded-3xl border border-dashed border-white/10">
              <p className="text-gray-500">Inventory is currently empty.</p>
            </div>
          )}
        </div>

        <div className="mt-12 p-6 bg-blue-900/10 border border-blue-500/20 rounded-2xl">
          <p className="text-blue-400 text-xs leading-relaxed italic">
            <strong>Developer Note:</strong> This dashboard is synced with Browser LocalStorage for demo purposes. 
            In a production environment, clicking "Delete" would send a DELETE request to your backend API (e.g., MongoDB or PostgreSQL).
          </p>
        </div>
      </div>
    </div>
  );
}