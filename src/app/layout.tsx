import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar"; // Import the new component
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Riffat Elegant Mart | Premium Pakistani Fashion",
  description: "Luxury Clothes & Shoes Store - Hand-stitched elegance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white`}>
        <CartProvider>
          <Navbar /> {/* Render the interactive Navbar */}
          
          <main className="min-h-screen">
            {children}
          </main>

          <footer className="bg-black border-t border-white/5 py-16">
            <div className="max-w-7xl mx-auto px-6 text-center">
              <h2 className="text-2xl font-serif font-bold mb-4 italic tracking-widest">
                RIFFAT <span className="text-teal-500">ELEGANT</span> MART
              </h2>
              <p className="text-gray-500 text-sm max-w-md mx-auto mb-8 leading-relaxed">
                Celebrating the heritage of Pakistani craftsmanship with 
                modern luxury. From bespoke bridal wear to everyday essentials.
              </p>
              
              <div className="flex justify-center gap-6 mb-8 text-gray-400 text-xs uppercase tracking-widest">
                <span className="hover:text-teal-500 cursor-pointer">Instagram</span>
                <span className="hover:text-teal-500 cursor-pointer">Facebook</span>
                <span className="hover:text-teal-500 cursor-pointer">WhatsApp</span>
              </div>

              <div className="text-gray-700 text-[10px] uppercase tracking-[0.3em] font-bold">
                © {new Date().getFullYear()} All Rights Reserved. Faisalabad, Pakistan.
              </div>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}