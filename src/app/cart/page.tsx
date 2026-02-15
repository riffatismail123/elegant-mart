"use client";

import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-serif font-bold mb-10 border-b border-white/10 pb-6"
        >
          Shopping Bag
        </motion.h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-[#1a1a1a] rounded-3xl border border-dashed border-white/10">
            <p className="text-gray-400 mb-6 text-xl">Your bag is empty.</p>
            <Link href="/" className="bg-teal-600 px-8 py-3 rounded-full font-bold hover:bg-teal-500 transition">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                key={item.id}
                className="flex flex-col md:flex-row justify-between items-center bg-[#1a1a1a] p-6 rounded-2xl border border-white/5 hover:border-teal-500/30 transition-colors"
              >
                <div className="flex items-center gap-6 mb-4 md:mb-0">
                  <div className="w-20 h-24 bg-gray-800 rounded-lg overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">{item.name}</h2>
                    <p className="text-teal-400 font-mono">Rs. {item.price.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="flex items-center bg-black rounded-full px-4 py-2 border border-white/10">
                    <button 
                      onClick={() => decreaseQty(item.id)}
                      className="text-xl px-2 hover:text-teal-400 transition"
                    >
                      −
                    </button>
                    <span className="mx-4 font-bold w-4 text-center">{item.qty}</span>
                    <button 
                      onClick={() => increaseQty(item.id)}
                      className="text-xl px-2 hover:text-teal-400 transition"
                    >
                      +
                    </button>
                  </div>
                  
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-400 text-sm font-semibold underline underline-offset-4"
                  >
                    Remove
                  </button>
                </div>
              </motion.div>
            ))}

            <div className="mt-10 p-8 bg-linear-to-br from-teal-900/20 to-transparent rounded-3xl border border-teal-500/20">
              <div className="flex justify-between items-center text-2xl font-bold">
                <span>Total Amount:</span>
                <span className="text-teal-400">Rs. {total.toLocaleString()}</span>
              </div>
              <button className="w-full mt-8 bg-white text-black py-4 rounded-full font-black text-lg hover:bg-teal-400 hover:text-white transition-all shadow-xl uppercase tracking-widest">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}