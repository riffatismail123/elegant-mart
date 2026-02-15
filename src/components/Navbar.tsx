"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="fixed top-0 w-full z-50  border-b border-white/10 backdrop-blur-md bg-white/40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl md:text-2xl font-black uppercase italic tracking-tighter hover:opacity-80 transition-opacity">
 
            <span className="text-blue-300">Riffat</span> 
            <span className="text-teal-400 mx-2">Elegant</span> 
            <span className="text-blue-300">Mart</span>
          </Link>
        <div className="flex items-center space-x-6 text-sm font-bold uppercase tracking-widest">
          <Link href="/" className="hover:text-teal-400 transition hidden md:block">Home</Link>
          <Link href="/men" className="hover:text-teal-400 transition hidden md:block">Men</Link>
          <Link href="/women" className="hover:text-teal-400 transition hidden md:block">Women</Link>
          
          {/* Admin Link added here */}
          <Link href="/admin" className="text-sky-500 hover:text-white transition">Admin</Link>

          <Link href="/cart" className="relative flex items-center gap-2 bg-teal-600 px-4 py-2 rounded-full">
            <span>Bag</span>
            {totalItems > 0 && (
              <span className="bg-white text-teal-700 text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}