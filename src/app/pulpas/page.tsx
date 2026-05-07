"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

const categories = ["Todas", "Exóticas", "Clásicas", "Superalimentos"];

export default function PulpasPage() {
  const [activeCategory, setActiveCategory] = useState("Todas");

  const filtered =
    activeCategory === "Todas"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#f0f7e6] to-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
              Catálogo
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
              Nuestras Pulpas
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Frutas 100% naturales del campo colombiano. Sin conservantes, sin
              aditivos. Solo el sabor auténtico de la naturaleza.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-[#2D5016] text-white shadow-lg shadow-green-900/20"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Info Banner */}
          <div className="bg-[#f0f7e6] rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#2D5016]/10 flex items-center justify-center">
                <span className="text-lg">📦</span>
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">
                  Pedido mínimo: 6 unidades
                </p>
                <p className="text-gray-500 text-xs">
                  Puedes mezclar entre diferentes sabores
                </p>
              </div>
            </div>
            <div className="flex gap-6 text-sm">
              <div className="text-center">
                <p className="font-bold text-[#2D5016]">12+ uds</p>
                <p className="text-gray-500 text-xs">15% OFF + Envío gratis</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-[#2D5016]">18+ uds</p>
                <p className="text-gray-500 text-xs">20% OFF + Envío gratis</p>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">
                No hay pulpas en esta categoría todavía.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
